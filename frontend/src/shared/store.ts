import type { ReactiveElement } from "lit";
import type { Budget, BudgetEvent, HomeAssistant, ImportSummary } from "./types.ts";

const RETRY_MS = 1500;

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
}
