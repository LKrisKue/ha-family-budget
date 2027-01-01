import type { ReactiveElement } from "lit";
import { monthOf } from "../lib/dates.ts";
import type {
  Budget,
  BudgetEvent,
  Change,
  Collection,
  Editable,
  HomeAssistant,
  Household,
  ImportSummary,
  IncomeEntry,
  Master,
  MonthlyExpense,
  Part,
  Reminders,
  Row,
} from "./types.ts";

const RETRY_MS = 1500;
const NOTICE_MS = 7000;

export interface Notice {
  text: string;
  error?: boolean;
  undo?: () => Promise<unknown>;
}

const applyChange = <C extends Collection>(data: Budget, { collection, upsert, delete: gone }: Change<C>): Budget => {
  const rows = new Map((data[collection] as Row<C>[]).map((r) => [r.id, r]));
  for (const id of gone) rows.delete(id);
  for (const row of upsert) rows.set(row.id, row);
  return { ...data, [collection]: [...rows.values()] };
};

const has = <K extends string>(e: unknown, key: K): e is Record<K, unknown> => !!e && typeof e === "object" && key in e;

export const errorText = (e: unknown): string =>
  has(e, "message") && typeof e.message === "string" && e.message ? e.message : String(e);

/**
 * The household's data, kept live through family_budget/subscribe.
 * Writes go to the backend; its echo through the subscription is the truth.
 */
export class BudgetStore {
  data?: Budget;
  /** This user may not see the budget */
  denied = false;
  /** Connection problem (shown instead of the panel) */
  fatal?: string;
  /** The month all views show, YYYY-MM */
  month = monthOf(new Date());
  /** Short message at the bottom, with "undo" where possible */
  notice?: Notice;

  private noticeTimer?: ReturnType<typeof setTimeout>;
  private hass?: HomeAssistant;
  private hosts = new Set<ReactiveElement>();
  private unsubscribe?: Promise<() => void>;
  private retry?: ReturnType<typeof setTimeout>;

  attach(host: ReactiveElement): void {
    this.hosts.add(host);
  }

  detach(host: ReactiveElement): void {
    this.hosts.delete(host);
  }

  private notify(): void {
    for (const host of this.hosts) host.requestUpdate();
  }

  showMonth(key: string): void {
    this.month = key;
    this.notify();
  }

  tell(notice?: Notice): void {
    clearTimeout(this.noticeTimer);
    this.notice = notice;
    if (notice) this.noticeTimer = setTimeout(() => this.tell(), NOTICE_MS);
    this.notify();
  }

  /** Runs a change; a failure is shown as a notice. Resolves to whether it worked. */
  async attempt(action: () => Promise<unknown>, done?: Notice): Promise<boolean> {
    try {
      await action();
    } catch (e) {
      this.tell({ text: errorText(e), error: true });
      return false;
    }
    if (done) this.tell(done);
    return true;
  }

  connect(hass: HomeAssistant): void {
    this.hass = hass;
    if (this.unsubscribe || this.denied) return;
    const subscription = hass.connection.subscribeMessage<BudgetEvent>((event) => this.handle(event), {
      type: "family_budget/subscribe",
    });
    this.unsubscribe = subscription;
    subscription.catch((e: unknown) => {
      if (this.unsubscribe !== subscription) return;
      this.unsubscribe = undefined;
      const code = has(e, "code") ? e.code : undefined;
      if (code === "unauthorized") this.deny();
      else if (code === "not_loaded") this.reconnect();
      else this.fatal = errorText(e);
      this.notify();
    });
  }

  disconnect(): void {
    clearTimeout(this.retry);
    const unsubscribe = this.unsubscribe;
    this.unsubscribe = undefined;
    unsubscribe?.then((stop) => stop()).catch(() => {});
  }

  /** The integration is being reloaded: ask again in a moment */
  private reconnect(): void {
    this.disconnect();
    this.retry = setTimeout(() => this.hass && this.connect(this.hass), RETRY_MS);
  }

  private deny(): void {
    this.denied = true;
    this.data = undefined;
  }

  /** Applies a message from the backend. Public for tests. */
  handle(event: BudgetEvent): void {
    if (event.type === "snapshot") {
      this.data = event.data;
      this.fatal = undefined;
    } else if (event.type === "change") {
      if (this.data) this.data = applyChange(this.data, event);
    } else if (event.type === "household") {
      if (this.data) this.data = { ...this.data, household: event.household };
    } else if (event.type === "denied") {
      this.disconnect();
      this.deny();
    } else this.reconnect();
    this.notify();
  }

  private call<T>(command: string, payload: Record<string, unknown>): Promise<T> {
    return this.hass!.callWS<T>({ type: `family_budget/${command}`, ...payload });
  }

  start(people: string[]): Promise<void> {
    return this.call("start", { people });
  }

  checkBackup(backup: unknown): Promise<ImportSummary> {
    return this.call("import", { backup, dry_run: true });
  }

  importBackup(backup: unknown, replace: boolean): Promise<ImportSummary> {
    return this.call("import", { backup, replace });
  }

  /** Creates (without id) or changes an expense */
  save<C extends Editable>(collection: C, item: Omit<Row<C>, "id" | "created_at" | "specials"> & { id?: string }): Promise<Row<C>> {
    return this.call("save", { collection, item });
  }

  /** Changes some fields of a contract and leaves the others as they are now */
  patchContract(collection: "monthly_expenses" | "periodic_expenses", id: string, change: Partial<MonthlyExpense>): Promise<unknown> {
    const row = (this.data![collection] as { id: string }[]).find((r) => r.id === id);
    return this.call("save", { collection, item: { ...row, id, ...change } });
  }

  /** Deletes at once and offers to bring the entry back */
  remove<C extends Editable>(collection: C, item: Row<C>, text: string): Promise<boolean> {
    return this.attempt(() => this.call("delete", { collection, item_id: item.id }), {
      text,
      undo: () => this.call("save", { collection, item, restore: true }),
    });
  }

  /** Takes back an entry that was just created */
  discard(collection: Editable, id: string): Promise<void> {
    return this.call("delete", { collection, item_id: id });
  }

  /** How several contracts are paid; null takes the method away */
  assignPayment(item_ids: string[], method_id: string | null): Promise<void> {
    return this.call("assign_payment", { item_ids, method_id });
  }

  setIncome(entries: IncomeEntry[]): Promise<void> {
    return this.call("income", { entries });
  }

  setHousehold(change: Partial<Household>): Promise<void> {
    return this.call("household", change);
  }

  saveMaster(collection: Master, item: { id?: string; name: string; is_savings?: boolean; limit?: number | null; via?: string | null; person_id?: string | null }): Promise<unknown> {
    return this.call("master/save", { collection, item });
  }

  /** `target_id`: category that takes over the expenses; `discard_income`: also delete the income entered for it */
  deleteMaster(collection: Master, item_id: string, target_id: string | null, discard_income: boolean): Promise<void> {
    return this.call("master/delete", { collection, item_id, target_id, discard_income });
  }

  reminders(): Promise<Reminders> {
    return this.call("reminders", {});
  }

  setReminders(recipients: string[], days: number): Promise<void> {
    return this.call("reminders/set", { recipients, days });
  }

  testReminders(): Promise<void> {
    return this.call("reminders/test", {});
  }

  settle(month: string, part: Part, amount: number, payer_id: string | null, recipient_id: string | null): Promise<void> {
    return this.call("settle", { month: `${month}-01`, part, amount, payer_id, recipient_id });
  }

  unsettle(month: string, part: Part): Promise<void> {
    return this.call("unsettle", { month: `${month}-01`, part });
  }
}
