import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { cancellationDeadline } from "../lib/calculations.ts";
import { parseAmount } from "../lib/format.ts";
import type { TextKey } from "../shared/i18n.ts";
import type { Contract, Kind } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

export type ContractType = "monthly_expenses" | "periodic_expenses";

const INTERVALS = [1, 2, 3, 6, 12, 24];
const NOTICE_DAYS = [14, 28, 30, 42, 60, 90, 180];

export const intervalKey = (months: number): TextKey =>
  INTERVALS.includes(months) ? (`interval.${months}` as TextKey) : "interval.n";

/** All fields of both types; the interval fields are only sent for periodic expenses */
interface Draft {
  id?: string;
  description: string;
  category_id: string;
  person_id: string;
  kind: Kind;
  amount: string;
  valid_from: string | null;
  valid_until: string | null;
  notice_period_days: number | null;
  renewal_date: string | null;
  interval_months: number;
  due_date: string;
}

/** New contract or changes to one. Fires "done" when the sheet may close, "remove" for ending or deleting. */
export class ContractForm extends ViewElement {
  @property() type: ContractType = "monthly_expenses";
  @property({ attribute: false }) entry?: Contract;
  @state() private draft!: Draft;
  @state() private busy = false;

  static styles = [base, css`form { display: flex; flex-direction: column; gap: var(--sp-4); }`];

  connectedCallback(): void {
    super.connectedCallback();
    const data = this.store.data!;
    const periodic = { interval_months: 12, due_date: `${this.store.month}-01` };
    this.draft = this.entry
      ? { ...periodic, ...this.entry, amount: this.format.decimal(this.entry.amount) }
      : {
          ...periodic,
          description: "",
          category_id: this.categories[0]?.id ?? "",
          person_id: data.people[0].id,
          kind: "shared",
          amount: "",
          valid_from: null,
          valid_until: null,
          notice_period_days: null,
          renewal_date: null,
        };
  }

  private get categories() {
    return [...this.store.data!.expense_categories].sort((a, b) => a.name.localeCompare(b.name));
  }

  private set(change: Partial<Draft>): void {
    this.draft = { ...this.draft, ...change };
  }

  private get periodOk(): boolean {
    const { valid_from: from, valid_until: until } = this.draft;
    return !from || !until || until >= from;
  }

  private submit = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!this.periodOk) return;
    const { interval_months, due_date, ...common } = this.draft;
    const item = { ...common, description: common.description.trim(), amount: parseAmount(common.amount) };
    this.busy = true;
    const ok = await this.store.attempt(() =>
      this.type === "periodic_expenses"
        ? this.store.save("periodic_expenses", { ...item, interval_months, due_date })
        : this.store.save("monthly_expenses", item)
    );
    this.busy = false;
    if (ok) this.dispatchEvent(new CustomEvent("done"));
  };

  private hint() {
    const { t, draft, format } = this;
    if (!draft.notice_period_days) return nothing;
    const periodic = this.type === "periodic_expenses" && draft.due_date;
    const found = cancellationDeadline(periodic ? draft : { ...draft, interval_months: undefined }, new Date());
    return html`<p class="soft">${
      found
        ? t("contract.deadline", { renewal: format.day(found.renewal), deadline: format.day(found.deadline) })
        : t("contract.no_renewal")
    }</p>`;
  }

  render() {
    const { t, draft } = this;
    const data = this.store.data!;
    const periodic = this.type === "periodic_expenses";
    const value = (e: Event) => (e.target as HTMLInputElement | HTMLSelectElement).value;
    const option = (v: string | number, label: string, selected: boolean) =>
      html`<option value=${v} .selected=${selected}>${label}</option>`;
    const day = (label: TextKey, field: "valid_from" | "valid_until" | "renewal_date") => html`<label class="field">${t(label)}
      <input class="input" type="date" .value=${draft[field] ?? ""} @input=${(e: Event) => this.set({ [field]: value(e) || null })} />
    </label>`;
    // Values from the web app that are not in the lists stay selectable
    const intervals = [...new Set([...INTERVALS, draft.interval_months])].sort((a, b) => a - b);
    const notices = [...new Set([...NOTICE_DAYS, ...(draft.notice_period_days ? [draft.notice_period_days] : [])])].sort((a, b) => a - b);
    return html`<form @submit=${this.submit}>
      <div class="fields">
        <label class="field wide">${t("field.description")}
          <input class="input" required maxlength="200" autocomplete="off" pattern=".*\\S.*"
            .value=${draft.description} @input=${(e: Event) => this.set({ description: value(e) })} />
        </label>
        <label class="field">${t("field.amount")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
            .value=${draft.amount} @input=${(e: Event) => this.set({ amount: value(e) })} />
        </label>
        <label class="field">${t("field.category")}
          <select class="input" @change=${(e: Event) => this.set({ category_id: value(e) })}>
            ${this.categories.map((c) => option(c.id, c.name, c.id === draft.category_id))}
          </select>
        </label>
        <label class="field">${t("field.contract_payer")}
          <select class="input" @change=${(e: Event) => this.set({ person_id: value(e) })}>
            ${data.people.map((p) => option(p.id, p.name, p.id === draft.person_id))}
          </select>
        </label>
        <label class="field">${t("field.kind")}
          <select class="input" @change=${(e: Event) => this.set({ kind: value(e) as Kind })}>
            ${(["shared", "own"] as Kind[]).map((k) => option(k, t(`kind.${k}`), k === draft.kind))}
          </select>
        </label>
        ${periodic
          ? html`<label class="field">${t("field.interval")}
                <select class="input" @change=${(e: Event) => this.set({ interval_months: +value(e) })}>
                  ${intervals.map((n) => option(n, t(intervalKey(n), { n }), n === draft.interval_months))}
                </select>
              </label>
              <label class="field">${t("field.due_date")}
                <input class="input" type="date" required .value=${draft.due_date} @input=${(e: Event) => this.set({ due_date: value(e) })} />
              </label>`
          : nothing}
      </div>
      ${periodic && parseAmount(draft.amount)
        ? html`<p class="soft">${t("contract.provision", { amount: this.format.money(parseAmount(draft.amount) / draft.interval_months) })}</p>`
        : nothing}
      <div class="fields">
        ${day("field.valid_from", "valid_from")}${day("field.valid_until", "valid_until")}
        <p class="soft small wide">${t("contract.validity_help")}</p>
        <label class="field">${t("field.notice_period")}
          <select class="input" @change=${(e: Event) => this.set({ notice_period_days: value(e) ? +value(e) : null })}>
            ${option("", t("field.none"), !draft.notice_period_days)}
            ${notices.map((n) => option(n, t("notice.days", { n }), n === draft.notice_period_days))}
          </select>
        </label>
        ${day("field.renewal", "renewal_date")}
      </div>
      ${this.hint()}
      ${this.periodOk ? nothing : html`<p class="error-text" role="alert">${t("contract.period_wrong")}</p>`}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy || !this.periodOk}>${t("common.save")}</button>
        ${this.entry
          ? html`<button type="button" class="btn btn--quiet" @click=${() => this.dispatchEvent(new CustomEvent("remove"))}>${t("contract.remove")}</button>`
          : nothing}
      </div>
    </form>`;
  }
}
