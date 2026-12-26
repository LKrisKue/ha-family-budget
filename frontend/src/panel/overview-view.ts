import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { addUp, calculate, sum, transfers, upcomingDeadlines, upcomingPayments, type MonthResult, type PerPerson } from "../lib/calculations.ts";
import { daysUntil, monthOf, shiftMonth } from "../lib/dates.ts";
import type { TextKey } from "../shared/i18n.ts";
import { icon, mdiArrowRight, mdiCalendarClock, mdiCheckCircle, mdiChevronLeft, mdiChevronRight, mdiContentCut } from "../shared/icons.ts";
import type { Budget, Part } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

export class OverviewView extends ViewElement {
  @state() private month = monthOf(new Date());

  static styles = [
    base,
    css`
      :host { display: block; container-type: inline-size; }
      .months { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .months button.name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: minmax(300px, 2fr) 3fr; } }

      .transfer__amount { font-size: 2.25rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
      .even { display: flex; align-items: center; gap: var(--sp-2); font-size: var(--fs-large); font-weight: 600; }
      .even svg { width: 26px; height: 26px; color: var(--success-color, #2e7d32); }
      .part { display: grid; gap: 2px; padding-top: var(--sp-4); border-top: 1px solid var(--border); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .who { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 0 var(--sp-1); }
      .who svg { width: 16px; height: 16px; color: var(--ink-soft); }

      .coming { display: flex; gap: var(--sp-3); }
      .coming > svg { flex: none; width: 24px; height: 24px; color: var(--accent); }
      .coming > div { flex: 1; min-width: 0; }

      .table-wrap { overflow-x: auto; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: var(--sp-2) 0 var(--sp-2) var(--sp-4); border-bottom: 1px solid var(--border); text-align: right; }
      th:first-child, td:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      tr.sum > * { font-weight: 600; }
      tr:last-child > * { border-bottom: 0; }
      .minus { color: var(--danger); }
      @container (max-width: 480px) {
        .card { padding: var(--sp-4); }
        th, td { padding-left: var(--sp-2); font-size: var(--fs-small); }
        th:first-child { hyphens: auto; }
      }
    `,
  ];

  render() {
    const data = this.store.data!;
    const t = this.t;
    const result = calculate(data, this.month);
    const today = new Date();
    return html`<div class="stack">
      <div class="months">
        <button type="button" class="icon-btn" aria-label=${t("month.previous")} @click=${() => (this.month = shiftMonth(this.month, -1))}>
          ${icon(mdiChevronLeft)}
        </button>
        <button type="button" class="name" title=${t("month.today")} aria-live="polite" @click=${() => (this.month = monthOf(today))}>
          ${this.format.month(this.month)}
        </button>
        <button type="button" class="icon-btn" aria-label=${t("month.next")} @click=${() => (this.month = shiftMonth(this.month, 1))}>
          ${icon(mdiChevronRight)}
        </button>
      </div>
      <div class="grid">
        <div class="stack">${this.settlement(data, result)}${this.comingUp(data, today)}</div>
        ${this.table(data, result)}
      </div>
    </div>`;
  }

  private settlement(data: Budget, r: MonthResult) {
    const t = this.t;
    const variable = data.household.variable_enabled;
    const list = transfers(data.people, addUp(r.baseLoad.balance, r.consumption.balance));
    const nothingShared = r.baseLoad.total + r.consumption.total < 0.005;
    return html`<section class="card">
      <h2>${t("settle.title")}</h2>
      ${!r.totalIncome && !nothingShared
        ? html`<p class="soft">${t("settle.no_income")}</p>`
        : html`
            ${list.length
              ? list.map(
                  (x) => html`<div>
                    <p class="transfer__amount num">${this.format.money(x.amount)}</p>
                    <p>${t("settle.pays", { from: x.from.name, to: x.to.name })}</p>
                  </div>`
                )
              : html`<p class="even">${icon(mdiCheckCircle)}${t("settle.even")}</p>`}
            ${this.settlePart(data, "base_load", r.baseLoad.balance)}
            ${variable ? this.settlePart(data, "consumption", r.consumption.balance) : nothing}
          `}
    </section>`;
  }

  /** One of the two parts, with the note whether it was already settled */
  private settlePart(data: Budget, part: Part, balance: PerPerson) {
    const t = this.t;
    const list = transfers(data.people, balance);
    const settled = data.monthly_settlements.find((s) => s.part === part && s.month.slice(0, 7) === this.month);
    const amount = settled && this.format.money(settled.amount);
    const now = list.reduce((a, x) => a + x.amount, 0);
    const payerChanged = settled && list.length === 1 && settled.payer_id !== null && settled.payer_id !== list[0].from.id;
    return html`<div class="part">
      <h3>${t(`settle.${part}`)}</h3>
      ${list.length
        ? list.map(
            (x) => html`<p class="line"><span class="who">${x.from.name} ${icon(mdiArrowRight)} ${x.to.name}</span>
              <span class="num">${this.format.money(x.amount)}</span></p>`
          )
        : html`<p>${t("settle.even")}</p>`}
      <p class="soft small">
        ${settled
          ? settled.settled_at
            ? t("settle.done", { date: this.format.day(new Date(settled.settled_at)), amount: amount! })
            : t("settle.done_undated", { amount: amount! })
          : t("settle.open")}
        ${settled && (payerChanged || Math.abs(settled.amount - now) > 0.005) ? html`<strong>${t("settle.changed")}</strong>` : nothing}
      </p>
    </div>`;
  }

  private comingUp(data: Budget, today: Date) {
    const t = this.t;
    const deadlines = upcomingDeadlines(data, today);
    const payments = upcomingPayments(data, today);
    if (!deadlines.length && !payments.length) return nothing;
    return html`<section class="card">
      ${deadlines.length
        ? html`<div class="coming">${icon(mdiContentCut)}
            <div>
              <h3>${t("coming.deadlines")}</h3>
              ${deadlines.map(
                (d) => html`<p class="line"><span>${d.expense.description}</span>
                  <span class="num ${daysUntil(d.deadline, today) <= 7 ? "minus" : "soft"}">${t("coming.until", { date: this.format.day(d.deadline) })}</span></p>`
              )}
            </div>
          </div>`
        : nothing}
      ${payments.length
        ? html`<div class="coming">${icon(mdiCalendarClock)}
            <div>
              <h3>${t("coming.payments")}</h3>
              ${payments.map(
                (p) => html`<p class="line"><span>${p.expense.description} <span class="soft small">${this.format.day(p.date)}</span></span>
                  <span class="num">${this.format.money(p.expense.amount)}</span></p>`
              )}
            </div>
          </div>`
        : nothing}
    </section>`;
  }

  private table(data: Budget, r: MonthResult) {
    const t = this.t;
    const people = data.people;
    const rows: [TextKey, PerPerson][] = [
      ["table.own_fixed", r.ownFixed],
      ["table.own_periodic", r.ownPeriodic],
      ["table.own_variable", r.ownVariable],
      ["table.shared_fixed", r.sharedFixed],
      ["table.shared_periodic", r.sharedPeriodic],
      ["table.shared_variable", r.sharedVariable],
      ["table.balance_base", r.baseLoad.balance],
      ["table.balance_variable", r.consumption.balance],
      ["table.savings", r.savings],
    ];
    // Red only where it means a shortfall – a negative settlement is money somebody receives
    const cell = (value: number, strong: boolean) =>
      html`<td class="num ${strong && value < -0.005 ? "minus" : ""}">${this.format.money(value)}</td>`;
    const row = (key: TextKey, values: PerPerson, strong = false) => html`<tr class=${strong ? "sum" : ""}>
      <th scope="row">${t(key)}</th>
      ${people.map((p) => cell(values[p.id], strong))}${cell(sum(values), strong)}
    </tr>`;
    return html`<section class="card">
      <h2>${t("table.title")}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">${t("table.position")}</th>
            ${people.map((p) => html`<th scope="col">${p.name}</th>`)}<th scope="col">${t("common.total")}</th></tr></thead>
          <tbody>
            ${row("table.income", r.income, true)}
            <tr><th scope="row">${t("table.share")}</th>
              ${people.map((p) => html`<td class="num">${this.format.percent(r.share[p.id])}</td>`)}<td></td></tr>
            ${rows.filter(([, values]) => people.some((p) => Math.abs(values[p.id]) > 0.005)).map(([key, values]) => row(key, values))}
            ${row("table.expenses", r.expenses, true)}
            ${row("table.budget", r.budget, true)}
          </tbody>
        </table>
      </div>
    </section>`;
  }
}
