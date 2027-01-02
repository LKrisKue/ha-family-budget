import { css, html, nothing } from "lit";
import { addUp, calculate, sum, transfers, upcomingDeadlines, upcomingPayments, type MonthResult, type PerPerson, type Transfer } from "../lib/calculations.ts";
import { daysUntil, monthOf, toDate } from "../lib/dates.ts";
import { daysLeftIn, limitsIn } from "../lib/limits.ts";
import { personColor } from "../lib/persons.ts";
import type { TextKey } from "../shared/i18n.ts";
import { icon, mdiArrowRight, mdiCalendarClock, mdiCheckCircle, mdiContentCut } from "../shared/icons.ts";
import type { Budget, Part } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { limitRow, limitStyles } from "./limit-list.ts";
import { ViewElement } from "./view-element.ts";

export class OverviewView extends ViewElement {
  private get month(): string {
    return this.store.month;
  }

  static styles = [
    base,
    limitStyles,
    css`
      :host { display: block; container-type: inline-size; }
      .grid { display: grid; gap: var(--sp-4); align-items: start; }
      @container (min-width: 820px) { .grid { grid-template-columns: 1fr 1fr; } }

      .transfer__amount { font-size: 2.25rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
      .even { display: flex; align-items: center; gap: var(--sp-2); font-size: var(--fs-large); font-weight: 600; }
      .even svg { width: 26px; height: 26px; color: var(--success-color, #2e7d32); }
      .part { display: grid; gap: 2px; padding-top: var(--sp-4); border-top: 1px solid var(--border); }
      .part .btn { justify-self: start; margin-top: var(--sp-2); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .who { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 0 var(--sp-1); }
      .who svg { width: 16px; height: 16px; color: var(--ink-soft); }

      .coming { display: flex; gap: var(--sp-3); }
      .coming > svg { flex: none; width: 24px; height: 24px; color: var(--accent); }
      .coming > div { flex: 1; min-width: 0; }

      .all summary { font-size: var(--fs-large); font-weight: 600; cursor: pointer; }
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
    const result = calculate(data, this.month);
    const today = new Date();
    return html`<div class="grid">
        <div class="stack">${this.available(data, result, today)}${this.settlement(data, result)}</div>
        <div class="stack">${this.limits(data, today)}${this.specials(data)}${this.comingUp(data, today)}${this.table(data, result)}</div>
      </div>`;
  }

  /** The answer most people open the app for: what is left of the month */
  private available(data: Budget, r: MonthResult, today: Date) {
    const { t, format, month } = this;
    const name = format.month(month);
    if (!r.totalIncome) return html`<section class="card"><h2>${t("left.title", { month: name })}</h2><p class="soft">${t("left.no_income")}</p></section>`;
    const left = sum(r.budget);
    const parts: [TextKey, number][] = [
      ["table.income", r.totalIncome],
      ["left.fixed", -(sum(r.ownFixed) + sum(r.ownPeriodic) + r.baseLoad.total)],
      ["left.variable", -(sum(r.ownVariable) + r.consumption.total)],
      ["table.savings", -sum(r.savings)],
    ];
    return html`<section class="card">
      <h2>${t(month < monthOf(today) ? "left.past" : "left.title", { month: name })}</h2>
      <p class="transfer__amount num ${left < -0.005 ? "minus" : ""}">${format.money(left)}</p>
      <div>${data.people.map((p) => html`<p class="line"><span class="person" style="--person:${personColor(p.color)}">${p.name}</span><span class="num ${r.budget[p.id] < -0.005 ? "minus" : ""}">${format.money(r.budget[p.id])}</span></p>`)}</div>
      <div class="part soft small">${parts.filter(([, n]) => Math.abs(n) > 0.005).map(([key, n]) => html`<p class="line"><span>${t(key)}</span><span class="num">${format.money(n)}</span></p>`)}</div>
    </section>`;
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
          : t(part === "consumption" && this.month === monthOf(new Date()) ? "settle.running" : "settle.open")}
        ${settled && (payerChanged || Math.abs(settled.amount - now) > 0.005) ? html`<strong>${t("settle.changed")}</strong>` : nothing}
      </p>
      <button type="button" class="btn btn--small" @click=${() => this.toggle(part, list, !!settled)}>
        ${t(settled ? "settle.unmark" : "settle.mark")}
      </button>
    </div>`;
  }

  private toggle(part: Part, list: Transfer[], settled: boolean): void {
    const { store, month } = this;
    // Payer and recipient are only unambiguous for a single transfer
    const only = list.length === 1 ? list[0] : undefined;
    const amount = Math.round(list.reduce((a, x) => a + x.amount, 0) * 100) / 100;
    void store.attempt(() =>
      settled ? store.unsettle(month, part) : store.settle(month, part, amount, only?.from.id ?? null, only?.to.id ?? null)
    );
  }

  private limits(data: Budget, today: Date) {
    const { t, format } = this;
    const list = limitsIn(data, this.month);
    if (!list.length) return nothing;
    const days = daysLeftIn(this.month, today);
    return html`<section class="card">
      <div><h2>${t("limit.title")}</h2>${days ? html`<p class="soft small">${t(days === 1 ? "limit.last_day" : "limit.days", { n: days })}</p>` : nothing}</div>
      ${list.map((s) => limitRow(s, t, format))}
    </section>`;
  }

  /** Explains why this month differs from the others */
  private specials(data: Budget) {
    const { t, format } = this;
    const list = [...data.monthly_expenses, ...data.periodic_expenses].flatMap((r) => r.specials.filter((s) => s.date.startsWith(this.month)).map((s) => ({ r, s })));
    if (!list.length) return nothing;
    return html`<section class="card">
      <h2>${t("special.title")}</h2>
      ${list.map(({ r, s }) => html`<p class="line"><span>${r.description} <span class="soft small">${s.note ?? t(s.amount < 0 ? "special.refund" : "special.cost")}, ${format.day(toDate(s.date))}</span></span><span class="num">${format.money(s.amount)}</span></p>`)}
    </section>`;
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
                  <span class="num">${this.format.money(p.amount)}</span></p>`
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
    return html`<details class="card all">
      <summary>${t("table.title")}</summary>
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
    </details>`;
  }
}
