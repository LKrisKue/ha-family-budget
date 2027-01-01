import { css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { byNewest, groupByDay } from "../lib/bookings.ts";
import { cancellationDeadline, nextDueDate, specialsIn, status } from "../lib/calculations.ts";
import { lastDayOf, toDate } from "../lib/dates.ts";
import { costIn, isCalculated } from "../lib/cost.ts";
import { chainOf, paidWith } from "../lib/payment.ts";
import { personColor } from "../lib/persons.ts";
import type { TextKey } from "../shared/i18n.ts";
import { icon, mdiDelete, mdiPlus } from "../shared/icons.ts";
import type { Contract, Kind, PeriodicExpense, VariableExpense } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { intervalKey, type ContractType } from "./contract-form.ts";
import type { BudgetSheet } from "./sheet.ts";
import type { ShowCategory } from "./stats-view.ts";
import { ViewElement } from "./view-element.ts";

type Segment = ContractType | "variable_expenses" | "loans";
const SEGMENTS: Record<Segment, TextKey> = {
  monthly_expenses: "expenses.monthly",
  periodic_expenses: "expenses.periodic",
  variable_expenses: "expenses.variable",
  loans: "loan.title",
};
const SORTS = { description: "field.description", amount: "field.amount", category: "field.category", due: "field.due_date" } as const;
const NO_FILTER = { search: "", person: "", kind: "" as Kind | "", category: "", status: "active" as ReturnType<typeof status> | "all", method: "" };

type Open =
  | { sheet: "contract"; entry?: Contract }
  | { sheet: "remove"; entry: Contract }
  | { sheet: "specials"; entry: Contract }
  | { sheet: "booking"; entry?: VariableExpense };

const isPeriodic = (r: Contract): r is PeriodicExpense => "interval_months" in r;
const perMonth = (r: Contract, month: string): number => costIn(r, month) / (isPeriodic(r) ? r.interval_months : 1);

export class ExpensesView extends ViewElement {
  /** Coming from the statistics: start with the entries of this category */
  @property({ attribute: false }) preset?: ShowCategory;
  @state() private segment: Segment = "monthly_expenses";
  @state() private filter = NO_FILTER;
  @state() private sort: keyof typeof SORTS = "description";
  @state() private open?: Open;

  static styles = [
    base,
    css`
      :host { display: block; container-type: inline-size; }
      @container (max-width: 480px) { .segments button { padding: 0 2px; font-size: 0.875rem; } }
      .tools { display: flex; gap: var(--sp-3); }
      .tools .input { flex: 1; min-width: 0; }
      details { border-radius: var(--r-field); }
      summary { width: fit-content; padding: var(--sp-2) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .fields { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); padding-top: var(--sp-2); }
      .list { padding: 0 var(--sp-4); gap: 0; }
      .list li + li, .list .total { border-top: 1px solid var(--border); }
      .list .total { padding: var(--sp-4) 0; }
      .row { display: flex; align-items: center; gap: var(--sp-2); }
      .row__main {
        flex: 1;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 2px var(--sp-3);
        min-width: 0;
        padding: var(--sp-3) 0;
        border: 0;
        background: none;
        text-align: left;
        cursor: pointer;
      }
      .row__title { font-weight: 600; overflow-wrap: anywhere; }
      .row__amount { font-weight: 600; text-align: right; }
      .meta { display: flex; flex-wrap: wrap; gap: 0 var(--sp-3); }
      .meta--right { text-align: right; }
      .badge { color: var(--danger); font-weight: 600; }
      .day { display: flex; justify-content: space-between; padding: var(--sp-4) 0 var(--sp-1); color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      .empty { padding: var(--sp-5) 0; }
      .choice { display: flex; flex-direction: column; align-items: flex-start; gap: var(--sp-2); }
      .choice + .choice { padding-top: var(--sp-4); border-top: 1px solid var(--border); }
    `,
  ];

  protected willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("preset") || !this.preset) return;
    this.segment = this.preset.segment;
    this.filter = { ...NO_FILTER, category: this.preset.category };
  }

  // ─── Names and filters ───────────────────────────────────────────────────

  private categoryName(id: string): string {
    return this.store.data!.expense_categories.find((c) => c.id === id)?.name ?? "—";
  }

  private person(id: string) {
    const person = this.store.data!.people.find((p) => p.id === id);
    return html`<span class="person" style="--person:${personColor(person?.color ?? 0)}">${person?.name ?? "—"}</span>`;
  }

  /** "-" are those without a method */
  private paid(r: Contract | VariableExpense): boolean {
    const { method } = this.filter;
    const methods = this.store.data!.payment_methods;
    if (!method) return true;
    return method === "-" ? !chainOf(methods, r.payment_method_id).length : paidWith(methods, r, method);
  }

  private fits(r: Contract | VariableExpense): boolean {
    const f = this.filter;
    const text = "description" in r ? r.description : `${r.place ?? ""} ${r.note ?? ""}`;
    return (
      (!f.person || r.person_id === f.person) &&
      (!f.kind || r.kind === f.kind) &&
      (!f.category || r.category_id === f.category) &&
      this.paid(r) &&
      `${text} ${this.categoryName(r.category_id)}`.toLocaleLowerCase().includes(f.search.trim().toLocaleLowerCase())
    );
  }

  private contracts(type: ContractType): Contract[] {
    const today = new Date();
    const compare: Record<keyof typeof SORTS, (a: Contract, b: Contract) => number> = {
      description: (a, b) => a.description.localeCompare(b.description),
      amount: (a, b) => costIn(b, this.store.month) - costIn(a, this.store.month),
      category: (a, b) => this.categoryName(a.category_id).localeCompare(this.categoryName(b.category_id)),
      due: (a, b) =>
        isPeriodic(a) && isPeriodic(b) ? nextDueDate(a, today).getTime() - nextDueDate(b, today).getTime() : 0,
    };
    return (this.store.data![type] as Contract[])
      // An ended contract shows up again in a month with a late payment
      .filter((r) => this.fits(r) && (this.filter.status === "all" || status(r, this.store.month) === this.filter.status || (this.filter.status === "active" && !!specialsIn(r, this.store.month))))
      .sort((a, b) => compare[this.sort](a, b) || compare.description(a, b));
  }

  // ─── Pieces ──────────────────────────────────────────────────────────────

  private tools(segment: Segment) {
    const { t, filter } = this;
    const data = this.store.data!;
    const contract = segment !== "variable_expenses";
    const active = [filter.person, filter.kind, filter.category, contract && filter.status !== "active", filter.method].filter(Boolean).length;
    const choose = (label: TextKey, key: keyof typeof NO_FILTER, options: [string, string][]) => html`<label class="field small">${t(label)}
      <select class="input" @change=${(e: Event) => (this.filter = { ...filter, [key]: (e.target as HTMLSelectElement).value })}>
        ${options.map(([v, name]) => html`<option value=${v} .selected=${v === filter[key]}>${name}</option>`)}
      </select>
    </label>`;
    const all: [string, string] = ["", t("common.all")];
    const categories = [...data.expense_categories].sort((a, b) => a.name.localeCompare(b.name));
    return html`
      <div class="tools">
        <input class="input" type="search" aria-label=${t("expenses.search")} placeholder=${t("expenses.search")}
          .value=${filter.search} @input=${(e: Event) => (this.filter = { ...filter, search: (e.target as HTMLInputElement).value })} />
        ${contract
          ? html`<button type="button" class="btn" @click=${() => (this.open = { sheet: "contract" })}>${icon(mdiPlus)}${t("contract.new")}</button>`
          : nothing}
      </div>
      <details>
        <summary>${active ? t("expenses.filter_active", { n: active }) : t("expenses.filter")}</summary>
        <div class="fields">
          ${choose("field.contract_payer", "person", [all, ...data.people.map((p): [string, string] => [p.id, p.name])])}
          ${choose("field.kind", "kind", [all, ["shared", t("kind.shared")], ["own", t("kind.own")]])}
          ${choose("field.category", "category", [all, ...categories.map((c): [string, string] => [c.id, c.name])])}
          ${data.payment_methods.length
            ? choose("payment.field", "method", [
                all,
                ...[...data.payment_methods].sort((a, b) => a.name.localeCompare(b.name)).map((m): [string, string] => [m.id, m.name]),
                ["-", t("payment.none")],
              ])
            : nothing}
          ${contract
            ? html`${choose("expenses.status", "status", [
                  ["active", t("expenses.active")],
                  ["ended", t("expenses.ended")],
                  ["planned", t("expenses.planned")],
                  ["all", t("common.all")],
                ])}
                <label class="field small">${t("expenses.sort")}
                  <select class="input" @change=${(e: Event) => (this.sort = (e.target as HTMLSelectElement).value as keyof typeof SORTS)}>
                    ${(Object.keys(SORTS) as (keyof typeof SORTS)[])
                      .filter((k) => k !== "due" || segment === "periodic_expenses")
                      .map((k) => html`<option value=${k} .selected=${k === this.sort}>${t(SORTS[k])}</option>`)}
                  </select>
                </label>`
            : nothing}
        </div>
        ${active ? html`<button type="button" class="btn btn--small btn--quiet" @click=${() => (this.filter = NO_FILTER)}>${t("expenses.reset")}</button>` : nothing}
      </details>
    `;
  }

  private contractRow(r: Contract) {
    const { t, format } = this;
    const today = new Date();
    const deadline = status(r, this.store.month) === "active" ? cancellationDeadline(r, today) : null;
    const special = specialsIn(r, this.store.month);
    const method = this.store.data!.payment_methods.find((m) => m.id === r.payment_method_id);
    const next = r.changes.find((c) => c.from.slice(0, 7) > this.store.month && !isCalculated(r, c.from.slice(0, 7)));
    return html`<li class="row">
      <button type="button" class="row__main" @click=${() => (this.open = { sheet: "contract", entry: r })}>
        <span class="row__title">${r.description}</span>
        <span class="row__amount num">${format.money(costIn(r, this.store.month))}</span>
        <span class="meta soft small">
          ${special ? html`<strong>${t(special < 0 ? "special.refund_in" : "special.in", { amount: format.money(Math.abs(special)) })}</strong>` : nothing}
          ${this.person(r.person_id)}<span>${t(`kind.${r.kind}`)}</span><span>${this.categoryName(r.category_id)}</span>
          ${method ? html`<span>${method.name}</span>` : nothing}
          ${isPeriodic(r) ? html`<span>${t(intervalKey(r.interval_months), { n: r.interval_months })}, ${t("contract.due", { date: format.day(nextDueDate(r, today)) })}</span>` : nothing}
          ${r.valid_from && status(r, this.store.month) === "planned" ? html`<span>${t("contract.from", { date: format.day(toDate(r.valid_from)) })}</span>` : nothing}
          ${next ? html`<span>${t("price.next", { month: format.month(next.from.slice(0, 7)), amount: format.money(next.amount) })}</span>` : nothing}
          ${r.valid_until ? html`<span>${t("contract.until", { date: format.day(toDate(r.valid_until)) })}</span>` : nothing}
          ${deadline && deadline.deadline >= today ? html`<span>${t("contract.cancel_by", { date: format.day(deadline.deadline) })}</span>` : nothing}
        </span>
        ${isPeriodic(r) ? html`<span class="meta--right soft small num">${t("common.per_month", { amount: format.money(perMonth(r, this.store.month)) })}</span>` : nothing}
      </button>
    </li>`;
  }

  private contractList(type: ContractType) {
    const { t, format } = this;
    const rows = this.contracts(type);
    const specials = rows.reduce((a, r) => a + specialsIn(r, this.store.month), 0);
    return html`<section class="card list">
      ${rows.length
        ? html`<ul>${rows.map((r) => this.contractRow(r))}</ul>
            ${specials ? html`<p class="total"><span>${t("special.sum", { month: format.month(this.store.month) })}</span><span class="num">${format.money(specials)}</span></p>` : nothing}
            <p class="total"><span>${t("expenses.sum_month")}</span><span class="num">${format.money(rows.reduce((a, r) => a + (status(r, this.store.month) === "active" || this.filter.status !== "active" ? perMonth(r, this.store.month) : 0), 0))}</span></p>`
        : this.empty(this.store.data![type].length > 0)}
    </section>`;
  }

  private bookingList() {
    const { t, format, store } = this;
    const month = store.data!.variable_expenses.filter((b) => b.date.startsWith(store.month));
    const rows = month.filter((b) => this.fits(b)).sort(byNewest);
    return html`<section class="card list">
      ${rows.length
        ? html`${groupByDay(rows).map(
              (day) => html`<p class="day"><span>${format.weekday(toDate(day.date))}</span><span class="num">${format.money(day.sum)}</span></p>
                <ul>${day.items.map((b) => this.bookingRow(b))}</ul>`
            )}
            <p class="total"><span>${t("expenses.sum")}</span><span class="num">${format.money(rows.reduce((a, b) => a + b.amount, 0))}</span></p>`
        : month.length
          ? this.empty(true)
          : html`<p class="empty soft">${t("booking.none")}</p>`}
    </section>`;
  }

  private bookingRow(b: VariableExpense) {
    const { t, format } = this;
    const category = this.categoryName(b.category_id);
    const method = this.store.data!.payment_methods.find((m) => m.id === b.payment_method_id);
    return html`<li class="row">
      <button type="button" class="row__main" @click=${() => (this.open = { sheet: "booking", entry: b })}>
        <span class="row__title">${category}</span><span class="row__amount num">${format.money(b.amount)}</span>
        <span class="meta soft small">${this.person(b.person_id)}<span>${t(`kind.${b.kind}`)}</span>${method ? html`<span>${method.name}</span>` : nothing}${b.place ? html`<span>${b.place}</span>` : nothing}${b.note ? html`<span>${b.note}</span>` : nothing}</span>
      </button>
      <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${t("booking.delete")}: ${category} ${format.money(b.amount)}`}
        @click=${() => this.store.remove("variable_expenses", b, t("booking.deleted", { text: `${category} · ${format.money(b.amount)}` }))}>${icon(mdiDelete)}</button>
    </li>`;
  }

  private empty(filtered: boolean) {
    return html`<p class="empty soft">${this.t(filtered ? "expenses.no_match" : "expenses.empty")}</p>`;
  }

  // ─── Sheets ──────────────────────────────────────────────────────────────

  private closeSheet = (): void => this.renderRoot.querySelector<BudgetSheet>("fb-sheet")?.close();

  private sheet(type: ContractType) {
    const { t, open } = this;
    if (!open) return nothing;
    const heading =
      open.sheet === "remove"
        ? t("contract.remove_title", { name: open.entry.description })
        : open.sheet === "specials"
          ? `${t("special.title")}: ${open.entry.description}`
        : open.sheet === "booking"
          ? t(open.entry ? "booking.edit" : "booking.new")
          : t(open.entry ? "contract.edit" : type === "monthly_expenses" ? "contract.new_monthly" : "contract.new_periodic");
    return html`<fb-sheet .heading=${heading} .closeLabel=${t("common.close")} @closed=${() => (this.open = undefined)}>
      ${open.sheet === "contract"
        ? html`<fb-contract-form .type=${type} .entry=${open.entry} .store=${this.store} .t=${t} .format=${this.format}
            @done=${this.closeSheet} @specials=${() => (this.open = { sheet: "specials", entry: open.entry! })} @remove=${() => (this.open = { sheet: "remove", entry: open.entry! })}></fb-contract-form>`
        : open.sheet === "booking"
          ? html`<fb-booking-form .entry=${open.entry} .store=${this.store} .t=${t} .format=${this.format} @done=${this.closeSheet}></fb-booking-form>`
          : open.sheet === "specials"
            ? html`<fb-specials-editor .type=${type} .contractId=${open.entry.id} .store=${this.store} .t=${t} .format=${this.format}></fb-specials-editor>`
            : this.removal(type, open.entry)}
    </fb-sheet>`;
  }

  /** Ending keeps the past as it was, deleting changes it */
  private removal(type: ContractType, r: Contract) {
    const { t, store, format } = this;
    const end = async () => {
      const { created_at: _, ...item } = r;
      const save = (valid_until: string | null) =>
        type === "periodic_expenses"
          ? store.save(type, { ...(item as PeriodicExpense), valid_until })
          : store.save(type, { ...item, valid_until });
      const done = { text: t("contract.ended", { name: r.description }), undo: () => save(r.valid_until) };
      if (await store.attempt(() => save(lastDayOf(store.month)), done)) this.closeSheet();
    };
    const remove = async () => {
      const text = t("booking.deleted", { text: r.description });
      const ok = type === "periodic_expenses" ? store.remove(type, r as PeriodicExpense, text) : store.remove(type, r, text);
      if (await ok) this.closeSheet();
    };
    const endable = status(r, store.month) === "active" && (!r.valid_until || r.valid_until > lastDayOf(store.month));
    return html`
      ${endable
        ? html`<div class="choice">
            <button type="button" class="btn btn--primary" @click=${end}>${t("contract.end", { month: format.month(store.month) })}</button>
            <p class="soft">${t("contract.end_help")}</p>
          </div>`
        : nothing}
      <div class="choice">
        <button type="button" class="btn btn--danger" @click=${remove}>${t("contract.delete")}</button>
        <p class="soft">${t("contract.delete_help")}</p>
      </div>
    `;
  }

  render() {
    const { t } = this;
    const variable = this.store.data!.household.variable_enabled;
    const segment = this.segment === "variable_expenses" && !variable ? "monthly_expenses" : this.segment;
    return html`<div class="stack">
      <div class="segments" role="group" aria-label=${t("expenses.segments")}>
        ${(Object.keys(SEGMENTS) as Segment[])
          .filter((id) => variable || id !== "variable_expenses")
          .map(
            (id) => html`<button type="button" aria-pressed=${id === segment ? "true" : "false"}
              @click=${() => {
                this.segment = id;
                if (id !== "periodic_expenses" && this.sort === "due") this.sort = "description";
              }}>${t(SEGMENTS[id])}</button>`
          )}
      </div>
      ${segment === "loans"
        ? html`<fb-loans-view .store=${this.store} .t=${t} .format=${this.format}></fb-loans-view>`
        : html`<div>${this.tools(segment)}</div>
            <fb-payment-summary ?bookings=${segment === "variable_expenses"} .store=${this.store} .t=${t} .format=${this.format} @booking=${(e: CustomEvent<VariableExpense>) => {
                  this.segment = "variable_expenses";
                  this.open = { sheet: "booking", entry: e.detail };
                }} @contract=${(e: CustomEvent<Contract>) => {
                  // The sums contain both kinds of contracts
                  this.segment = isPeriodic(e.detail) ? "periodic_expenses" : "monthly_expenses";
                  this.open = { sheet: "contract", entry: e.detail };
                }}></fb-payment-summary>
            ${segment === "variable_expenses" ? this.bookingList() : this.contractList(segment)}
            ${this.sheet(segment === "variable_expenses" ? "monthly_expenses" : segment)}`}
    </div>`;
  }
}
