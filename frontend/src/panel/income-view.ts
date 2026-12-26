import { css, html, nothing } from "lit";
import { live } from "lit/directives/live.js";
import { monthKey, parseDay } from "../lib/dates.ts";
import { parseAmount } from "../lib/format.ts";
import { incomeAmount, incomeEntries } from "../lib/income.ts";
import { personColor } from "../lib/persons.ts";
import type { IncomeEntry } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

export class IncomeView extends ViewElement {
  static styles = [
    base,
    css`
      :host { display: block; container-type: inline-size; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: minmax(300px, 2fr) 3fr; } }
      .card { gap: var(--sp-4); }
      .card .btn { align-self: flex-start; min-height: var(--target); height: auto; padding-block: var(--sp-2); text-align: left; }
      .line { display: grid; grid-template-columns: 1fr minmax(120px, 160px); align-items: center; gap: var(--sp-3); }
      h3 { padding-bottom: var(--sp-1); }
      .table-wrap { overflow-x: auto; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: var(--sp-1) 0 var(--sp-1) var(--sp-3); border-bottom: 1px solid var(--border); text-align: right; }
      th:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      tfoot > tr > * { padding-block: var(--sp-3); border-bottom: 0; font-weight: 600 !important; }
      th button { min-height: 40px; padding: 0 var(--sp-2) 0 0; border: 0; background: none; cursor: pointer; text-decoration: underline; text-decoration-color: var(--border-strong); text-underline-offset: 4px; }
      tr[aria-current="true"] > * { font-weight: 600; }
      @container (max-width: 480px) { td { font-size: 0.875rem; padding-left: var(--sp-2); } }
    `,
  ];

  private save(entries: IncomeEntry[], text?: string): void {
    const { store } = this;
    // What the same places hold now, for "undo"
    const before = entries.map((e) => ({ ...e, amount: incomeAmount(store.data!.income, e.person_id, e.category_id, e.month.slice(0, 7)) }));
    void store.attempt(() => store.setIncome(entries), text ? { text, undo: () => store.setIncome(before) } : undefined);
  }

  private onChange(e: Event, person_id: string, category_id: string): void {
    const input = e.target as HTMLInputElement;
    const amount = parseAmount(input.value);
    input.value = this.format.decimal(amount);
    const { month, data } = this.store;
    if (amount !== incomeAmount(data!.income, person_id, category_id, month)) {
      this.save([{ person_id, category_id, month: `${month}-01`, amount }]);
    }
  }

  private monthCard(year: number, month: number) {
    const { t, format, store } = this;
    const data = store.data!;
    const following = Array.from({ length: 11 - month }, (_, i) => monthKey(year, month + 1 + i));
    const hasIncome = data.income.some((r) => r.month.startsWith(store.month));
    return html`<section class="card">
      <h2>${t("income.title", { month: format.month(store.month) })}</h2>
      ${data.people.map(
        (p) => html`<div class="group">
          <h3><span class="person" style="--person:${personColor(p.color)}">${p.name}</span></h3>
          ${data.income_categories.map(
            (c) => html`<label class="line"><span>${c.name}</span>
              <input class="input input--amount" inputmode="decimal" autocomplete="off" aria-label=${`${c.name}, ${p.name}`}
                .value=${live(format.decimal(incomeAmount(data.income, p.id, c.id, store.month)))}
                @focus=${(e: Event) => (e.target as HTMLInputElement).select()}
                @keydown=${(e: KeyboardEvent) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                @change=${(e: Event) => this.onChange(e, p.id, c.id)} />
            </label>`
          )}
        </div>`
      )}
      <p class="soft small">${t("income.help")}</p>
      ${following.length && hasIncome
        ? html`<button type="button" class="btn" @click=${() => this.save(incomeEntries(data, store.month, following), t("income.carried"))}>
            ${t("income.carry", { year })}</button>`
        : nothing}
    </section>`;
  }

  private yearCard(year: number) {
    const { t, format, store } = this;
    const data = store.data!;
    const months = Array.from({ length: 12 }, (_, i) => monthKey(year, i));
    const sums = new Map<string, number>();
    for (const r of data.income) {
      const place = `${r.month.slice(0, 7)} ${r.person_id}`;
      sums.set(place, (sums.get(place) ?? 0) + r.amount);
    }
    const of = (key: string, person: string) => sums.get(`${key} ${person}`) ?? 0;
    const total = (keys: string[], people = data.people.map((p) => p.id)) =>
      keys.reduce((a, k) => a + people.reduce((b, p) => b + of(k, p), 0), 0);
    const empty = !total(months);
    const before = data.income.some((r) => r.month.startsWith(`${year - 1}`) && r.amount);
    return html`<section class="card">
      <h2>${t("income.year", { year })}</h2>
      ${empty && before
        ? html`<p>${t("income.copy_text", { year })}</p>
            <button type="button" class="btn"
              @click=${() => this.save(months.flatMap((k, i) => incomeEntries(data, monthKey(year - 1, i), [k])), t("income.copied"))}>
              ${t("income.copy", { year: year - 1 })}</button>`
        : nothing}
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${t("income.month")}</th>${data.people.map((p) => html`<th scope="col">${p.name}</th>`)}<th scope="col">${t("common.total")}</th></tr></thead>
        <tbody>${months.map(
          (k) => html`<tr aria-current=${k === store.month ? "true" : "false"}>
            <th scope="row"><button type="button" aria-label=${format.month(k)} @click=${() => store.showMonth(k)}>${format.shortMonth(k)}</button></th>
            ${data.people.map((p) => html`<td class="num">${format.money(of(k, p.id))}</td>`)}<td class="num">${format.money(total([k]))}</td>
          </tr>`
        )}</tbody>
        <tfoot><tr><th scope="row">${t("common.total")}</th>${data.people.map((p) => html`<td class="num">${format.money(total(months, [p.id]))}</td>`)}<td class="num">${format.money(total(months))}</td></tr></tfoot>
      </table></div>
    </section>`;
  }

  render() {
    if (!this.store.data!.income_categories.length) return html`<p class="card soft">${this.t("income.no_categories")}</p>`;
    const { year, month } = parseDay(`${this.store.month}-01`);
    return html`<div class="grid">${this.monthCard(year, month)}${this.yearCard(year)}</div>`;
  }
}
