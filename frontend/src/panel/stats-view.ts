import { css, html, nothing, type TemplateResult } from "lit";
import { state } from "lit/decorators.js";
import { parseDay } from "../lib/dates.ts";
import { personColor } from "../lib/persons.ts";
import { byCategory, byPlace, yearTrend, type Bar, type CategoryBar, type StatsFilter } from "../lib/stats.ts";
import type { TextKey } from "../shared/i18n.ts";
import type { Editable } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

const NO_FILTER: StatsFilter = { type: "", person: "", kind: "" };
const SEGMENT = { monthly: "monthly_expenses", periodic: "periodic_expenses", variable: "variable_expenses" } as const;

/** Leads from a category to its entries */
export interface ShowCategory {
  category: string;
  segment: Editable;
}

export class StatsView extends ViewElement {
  @state() private filter = NO_FILTER;

  static styles = [
    base,
    css`
      :host { display: block; container-type: inline-size; }
      .filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: var(--sp-3); }
      .filters .input { padding-left: var(--sp-2); padding-right: 30px; background-position: right 6px center; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 860px) { .grid { grid-template-columns: 1fr 1fr; } }
      .legend { display: flex; flex-wrap: wrap; gap: var(--sp-1) var(--sp-4); }
      .bars { display: flex; flex-direction: column; }
      .bars > * + * { border-top: 1px solid var(--border); }
      summary { display: block; padding: var(--sp-3) 0; cursor: pointer; }
      summary::-webkit-details-marker { display: none; }
      .head { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .head span:first-child { min-width: 0; overflow-wrap: anywhere; }
      .bar { display: flex; gap: 2px; height: 12px; margin: var(--sp-1) 0; }
      .bar i { min-width: 2px; background: var(--person); }
      .bar i:last-child { border-radius: 0 4px 4px 0; }
      .detail { padding-bottom: var(--sp-3); }
      .detail .btn { margin-top: var(--sp-2); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .up { color: var(--danger); font-weight: 600; }
      .down { color: var(--success-color, #2e7d32); font-weight: 600; }
    `,
  ];

  private get filtered(): boolean {
    return !!(this.filter.type || this.filter.person || this.filter.kind);
  }

  private filters() {
    const { t, filter } = this;
    const { people, household } = this.store.data!;
    const choose = (label: TextKey, key: keyof StatsFilter, options: [string, string][]) => html`<label class="field small">${t(label)}
      <select class="input" @change=${(e: Event) => (this.filter = { ...filter, [key]: (e.target as HTMLSelectElement).value })}>
        ${[["", t("common.all")], ...options].map(([v, name]) => html`<option value=${v} .selected=${v === filter[key]}>${name}</option>`)}
      </select>
    </label>`;
    return html`<div class="filters">
      ${choose("expenses.segments", "type", [
        ["monthly", t("expenses.monthly")],
        ["periodic", t("expenses.periodic")],
        ...(household.variable_enabled ? [["variable", t("expenses.variable")] as [string, string]] : []),
      ])}
      ${choose("field.contract_payer", "person", people.map((p) => [p.id, p.name]))}
      ${choose("field.kind", "kind", [["shared", t("kind.shared")], ["own", t("kind.own")]])}
    </div>`;
  }

  private legend() {
    return html`<div class="legend small">${this.store.data!.people.map(
      (p) => html`<span class="person" style="--person:${personColor(p.color)}">${p.name}</span>`
    )}</div>`;
  }

  /** Ranked bars, split by person; each opens to its exact numbers */
  private bars<B extends Bar>(bars: B[], hint: (bar: B, total: number) => unknown, action?: (bar: B) => TemplateResult) {
    const { format } = this;
    const people = this.store.data!.people;
    const total = bars.reduce((a, b) => a + b.total, 0);
    // Not simply the first one: the folded "other places" come last but can be the largest
    const max = Math.max(...bars.map((b) => b.total));
    return html`<div class="bars">
      ${bars.map(
        (bar) => html`<details>
          <summary>
            <span class="head"><span>${bar.name}</span><strong class="num">${format.money(bar.total)}</strong></span>
            <span class="bar" style="width:${(bar.total / max) * 100}%" aria-hidden="true">
              ${people.filter((p) => bar.people[p.id] > 0).map((p) => html`<i style="flex:${bar.people[p.id]};--person:${personColor(p.color)}"></i>`)}
            </span>
            <span class="head soft small">${hint(bar, total)}</span>
          </summary>
          <div class="detail">
            ${people.map((p) => html`<p class="line small"><span class="person" style="--person:${personColor(p.color)}">${p.name}</span><span class="num">${format.money(bar.people[p.id] ?? 0)}</span></p>`)}
            ${action?.(bar) ?? nothing}
          </div>
        </details>`
      )}
      <p class="line total" style="padding-top:var(--sp-3)"><span>${this.t("common.total")}</span><span class="num">${format.money(total)}</span></p>
    </div>`;
  }

  private comparison(bar: CategoryBar) {
    const { t, format } = this;
    const limit = this.store.data!.expense_categories.find((c) => c.id === bar.id)?.limit;
    // A limit says more than the average; with a filter on, the sums do not belong to it
    if (limit && !this.filtered) {
      const over = bar.total - limit;
      return html`<span class=${over > 0.005 ? "up" : ""}>${over > 0.005 ? t("limit.over", { amount: format.money(over) }) : t("limit.limit", { amount: format.money(limit) })}</span>`;
    }
    if (bar.average < 0.005) return nothing;
    const delta = bar.total - bar.average;
    // Small swings are noise
    const notable = Math.abs(delta) > bar.average * 0.15 && Math.abs(delta) > 5;
    return html`<span>${t("stats.average", { amount: format.money(bar.average) })}
      ${notable ? html`<span class=${delta > 0 ? "up" : "down"}>${delta > 0 ? "▲" : "▼"} ${format.money(Math.abs(delta))}</span>` : nothing}</span>`;
  }

  private show(bar: CategoryBar): void {
    const detail: ShowCategory = { category: bar.id, segment: SEGMENT[this.filter.type || bar.mainType] };
    this.dispatchEvent(new CustomEvent("show-category", { detail }));
  }

  render() {
    const { t, format, store, filter } = this;
    const data = store.data!;
    const month = format.month(store.month);
    const { year } = parseDay(`${store.month}-01`);
    const categories = byCategory(data, store.month, filter);
    const places = byPlace(data, store.month, filter, t("stats.no_place"), t("stats.other_places"));
    const share = (key: TextKey) => (bar: Bar, total: number) => html`<span>${t(key, { percent: format.percent(bar.total / total) })}</span>`;
    const none = html`<p class="soft">${t(this.filtered ? "expenses.no_match" : "expenses.empty")}</p>`;
    return html`<div class="stack">
      ${this.filters()}
      <div class="grid">
        <section class="card">
          <h2>${t("stats.categories", { month })}</h2>
          ${categories.length
            ? html`${this.legend()}
                ${this.bars(categories, (bar, total) => html`${share("stats.share")(bar, total)}${this.comparison(bar)}`, (bar) => html`<button type="button" class="btn btn--small" @click=${() => this.show(bar)}>${t("stats.show_entries")}</button>`)}
                ${data.household.mode === "cash" ? html`<p class="soft small">${t("stats.accrual_note")}</p>` : nothing}`
            : none}
        </section>
        <div class="stack">
          <section class="card">
            <h2>${t(this.filtered ? "stats.year_filtered" : "stats.year", { year })}</h2>
            <fb-year-chart .months=${yearTrend(data, year, filter)} .month=${store.month} .t=${t} .format=${format}></fb-year-chart>
            ${this.filtered ? html`<p class="soft small">${t("stats.filter_note")}</p>` : nothing}
          </section>
          ${data.household.variable_enabled && (!filter.type || filter.type === "variable")
            ? html`<section class="card">
                <h2>${t("stats.places", { month })}</h2>
                ${places.length ? html`${this.legend()}${this.bars(places, share("stats.share_variable"))}` : none}
              </section>`
            : nothing}
        </div>
      </div>
    </div>`;
  }
}
