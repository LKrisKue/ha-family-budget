import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import { cancellationDeadline } from "../lib/calculations.ts";
import { costIn, isCalculated } from "../lib/cost.ts";
import { shiftMonth } from "../lib/dates.ts";
import { parseAmount } from "../lib/format.ts";
import { addPast, amountIn, changeFrom, correctIn, inForceSince, withoutChange, type Prices } from "../lib/prices.ts";
import type { TextKey } from "../shared/i18n.ts";
import { icon, mdiDelete } from "../shared/icons.ts";
import type { Contract, Kind } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

export type ContractType = "monthly_expenses" | "periodic_expenses";

const INTERVALS = [1, 2, 3, 6, 12, 24];
/** Months offered for a new amount, seen from the month on screen */
const MONTHS_BACK = 24;
const MONTHS_AHEAD = 12;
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
  /** The amount as typed: what applies in the month on screen */
  amount: string;
  valid_from: string | null;
  valid_until: string | null;
  notice_period_days: number | null;
  renewal_date: string | null;
  payment_method_id?: string | null;
  interval_months: number;
  due_date: string;
}

/** New contract or changes to one. Fires "done" when the sheet may close, "remove" for ending or deleting. */
export class ContractForm extends ViewElement {
  @property() type: ContractType = "monthly_expenses";
  @property({ attribute: false }) entry?: Contract;
  @state() private draft!: Draft;
  /** Amounts over time, without what is being typed */
  @state() private prices: Prices = { amount: 0, changes: [] };
  /** Month from which the typed amount applies; empty means it corrects the present one */
  @state() private from = "";
  /** A change that was missed: the amount before it and the month it came */
  @state() private past = { before: "", from: "" };
  @state() private busy = false;

  static styles = [
    base,
    css`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .price { padding: var(--sp-4); border: 1px solid var(--accent); border-radius: var(--r-field); }
      .option { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { display: block; }
      .option .input { margin: var(--sp-1) 0; }
      summary { width: fit-content; padding: var(--sp-3) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      .past { padding-top: var(--sp-3); }
      .history li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 44px; }
      .history li + li { border-top: 1px solid var(--border); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    const data = this.store.data!;
    const periodic = { interval_months: 12, due_date: `${this.store.month}-01` };
    this.draft = this.entry
      ? { ...periodic, ...this.entry, amount: this.format.decimal(costIn(this.entry, this.store.month)) }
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
    if (!this.entry) return;
    this.prices = { amount: this.entry.amount, changes: this.entry.changes };
    this.from = this.months.includes(this.store.month) ? this.store.month : "";
  }

  // ─── Amounts over time ───────────────────────────────────────────────────

  /** Months a new amount can start in. In the first month of a contract there is nothing before it to keep. */
  private get months(): string[] {
    const { valid_from: first, valid_until: last } = this.draft;
    return Array.from({ length: MONTHS_BACK + MONTHS_AHEAD + 1 }, (_, i) => shiftMonth(this.store.month, i - MONTHS_BACK)).filter(
      (key) => (!first || key > first.slice(0, 7)) && (!last || key <= last.slice(0, 7))
    );
  }

  /** Repayment and interest of a credit line: the amount comes from the loan */
  private get calculated(): boolean {
    return !!this.entry && isCalculated(this.entry, this.store.month);
  }

  private get amountChanged(): boolean {
    return !!this.entry && !this.calculated && parseAmount(this.draft.amount) !== amountIn(this.prices, this.store.month);
  }

  /** The amounts to be saved */
  private get newPrices(): Prices {
    const amount = parseAmount(this.draft.amount);
    if (!this.entry) return { amount, changes: [] };
    if (!this.amountChanged) return this.prices;
    // The choice may have become impossible by changing the contract's period
    return this.from && this.months.includes(this.from)
      ? changeFrom(this.prices, this.from, amount)
      : correctIn(this.prices, this.store.month, amount);
  }

  private priceChoice() {
    if (!this.amountChanged || !parseAmount(this.draft.amount)) return nothing;
    const { t, format, months } = this;
    const since = inForceSince(this.prices, this.store.month);
    const from = months.includes(this.from) ? this.from : "";
    const month = months.includes(this.store.month) ? this.store.month : months.at(-1);
    return html`<div class="group price" role="radiogroup" aria-labelledby="price">
      <span class="label" id="price">${t("price.question")}</span>
      ${month
        ? html`<label class="option"><input type="radio" name="price" .checked=${live(!!from)} @change=${() => (this.from = month)} />
            <span>${t("price.from")}
              <select class="input" aria-label=${t("price.from")} @change=${(e: Event) => (this.from = (e.target as HTMLSelectElement).value)}>
                ${months.map((key) => html`<option value=${key} .selected=${key === (from || month)}>${format.month(key)}</option>`)}
              </select>
              <span class="soft small">${t("price.from_help")}</span></span></label>`
        : nothing}
      <label class="option"><input type="radio" name="price" .checked=${live(!from)} @change=${() => (this.from = "")} />
        <span>${t("price.correct")}
          <span class="soft small">${since ? t("price.correct_since", { month: format.month(since) }) : t("price.correct_all")}</span></span></label>
    </div>`;
  }

  /** All amounts so far; a change can be taken back */
  private history() {
    const { t, format, prices } = this;
    if (!prices.changes.length) return nothing;
    const remove = (from: string) => {
      const untouched = !this.amountChanged;
      this.prices = withoutChange(prices, from);
      if (untouched) this.set({ amount: format.decimal(amountIn(this.prices, this.store.month)) });
    };
    return html`<div class="group">
      <span class="label">${t("price.history")}</span>
      <ul class="history">
        <li><span>${t("price.first")}</span><span class="num">${format.money(prices.amount)}</span><span></span></li>
        ${prices.changes.map((c, i) => {
          const before = i ? prices.changes[i - 1].amount : prices.amount;
          const month = format.month(c.from.slice(0, 7));
          return html`<li><span>${t("price.since", { month })}
              ${before ? html`<span class="soft small">${c.amount > before ? "+" : "−"}${format.percent(Math.abs(c.amount / before - 1))}</span>` : nothing}</span>
            <span class="num">${format.money(c.amount)}</span>
            <button type="button" class="icon-btn icon-btn--quiet" aria-label=${t("price.remove", { month })} @click=${() => remove(c.from)}>${icon(mdiDelete)}</button></li>`;
        })}
      </ul>
    </div>`;
  }

  private get pastMonths(): string[] {
    return this.months.filter((key) => key <= this.store.month).reverse();
  }

  /** Takes over a missed change. The amount on screen stays as it is. */
  private enterPast = (): void => {
    const before = parseAmount(this.past.before);
    const from = this.past.from || this.pastMonths[0];
    if (!before || !from) return;
    this.prices = addPast(this.prices, from, before);
    this.past = { before: "", from: "" };
  };

  private pastChange() {
    const { t, format, past, pastMonths } = this;
    if (!this.entry || !pastMonths.length) return nothing;
    const from = past.from || pastMonths[0];
    return html`<details>
      <summary>${t("price.past")}</summary>
      <div class="group past">
        <p class="soft small">${t("price.past_help", { amount: format.money(amountIn(this.prices, from)), month: format.month(from) })}</p>
        <div class="fields">
          <label class="field">${t("price.before")}
            <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${format.decimal(0)} .value=${live(past.before)}
              @input=${(e: Event) => (this.past = { ...past, before: (e.target as HTMLInputElement).value })}
              @keydown=${(e: KeyboardEvent) => e.key === "Enter" && (e.preventDefault(), this.enterPast())} />
          </label>
          <label class="field">${t("price.changed_in")}
            <select class="input" @change=${(e: Event) => (this.past = { ...past, from: (e.target as HTMLSelectElement).value })}>
              ${pastMonths.map((key) => html`<option value=${key} .selected=${key === from}>${format.month(key)}</option>`)}
            </select>
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn" ?disabled=${!parseAmount(past.before)} @click=${this.enterPast}>${t("price.take_over")}</button></div>
      </div>
    </details>`;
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
    // Typed but not taken over yet: meant to be saved as well
    this.enterPast();
    // One-off payments and the loan have forms of their own: left out means unchanged
    const { interval_months, due_date, specials: _, loan: __, ...common } = this.draft as Draft & { specials?: unknown; loan?: unknown };
    const item = { ...common, description: common.description.trim(), ...this.newPrices };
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
          <input class="input input--amount" required ?readonly=${this.calculated} inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${this.format.decimal(0)}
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
        ${data.payment_methods.length
          ? html`<label class="field">${t("payment.field")}
              <select class="input" @change=${(e: Event) => this.set({ payment_method_id: value(e) || null })}>
                ${option("", t("field.none"), !draft.payment_method_id)}
                ${[...data.payment_methods].sort((a, b) => a.name.localeCompare(b.name)).map((m) => option(m.id, m.name, m.id === draft.payment_method_id))}
              </select>
            </label>`
          : nothing}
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
      ${this.calculated ? html`<p class="soft">${t("contract.calculated")}</p>` : html`${this.priceChoice()}${this.history()}${this.pastChange()}`}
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
          ? html`<button type="button" class="btn" @click=${() => this.dispatchEvent(new CustomEvent("specials"))}>${t("special.title")}${this.entry.specials.length ? ` (${this.entry.specials.length})` : ""}</button>
            <button type="button" class="btn btn--quiet" @click=${() => this.dispatchEvent(new CustomEvent("remove"))}>${t("contract.remove")}</button>`
          : nothing}
      </div>
    </form>`;
  }
}
