import { LitElement, css, html, nothing, svg } from "lit";
import { property, state } from "lit/decorators.js";
import type { Format } from "../lib/format.ts";
import { planYears, type PlanMonth } from "../lib/loans.ts";
import { axisTicks } from "../lib/stats.ts";
import type { Translate } from "../shared/i18n.ts";
import { base } from "../styles/base.ts";
import { column } from "./year-chart.ts";

const HEIGHT = 190;
const TOP = 10;
const BOTTOM = 24;
const LEFT = 48;
const GAP = 2;

/** Repayment plan: repayment and interest per year as stacked columns, the months of the chosen year as a table */
export class LoanPlan extends LitElement {
  @property({ attribute: false }) months: PlanMonth[] = [];
  @property({ attribute: false }) t!: Translate;
  @property({ attribute: false }) format!: Format;
  /** The year on show; empty means the running one */
  @state() private year = "";
  @state() private width = 600;

  private resize = new ResizeObserver(([entry]) => (this.width = Math.max(240, entry.contentRect.width)));

  static styles = [
    base,
    css`
      :host { display: block; }
      svg { display: block; width: 100%; cursor: pointer; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      text.on { fill: var(--ink); font-weight: 600; }
      .rule { stroke: var(--border); stroke-width: 1; }
      .band { fill: var(--surface-2); }
      .repaid { fill: var(--series-1); background: var(--series-1); }
      .interest { fill: var(--series-2); background: var(--series-2); }
      .key { display: inline-block; width: 10px; height: 10px; margin-right: 4px; border-radius: 3px; }
      table { width: 100%; margin-top: var(--sp-3); border-collapse: collapse; font-size: var(--fs-small); }
      th, td { padding: var(--sp-1) 0 var(--sp-1) var(--sp-2); text-align: right; white-space: nowrap; }
      th:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-weight: 600 !important; }
      .sum > * { border-top: 1px solid var(--border); font-weight: 600 !important; }
      .note td { padding-top: 0; text-align: left; padding-left: 0; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.resize.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  render() {
    const { t, format, width } = this;
    const years = planYears(this.months);
    if (!years.length) return nothing;
    const running = (this.months.find((m) => m.forecast) ?? this.months.at(-1)!).key.slice(0, 4);
    const find = (year: string) => years.findIndex((y) => y.year === year);
    const shown = Math.max(0, find(this.year) >= 0 ? find(this.year) : find(running));
    const choose = (i: number) => (this.year = years[Math.min(years.length - 1, Math.max(0, i))].year);
    const ticks = axisTicks(Math.max(...years.map((y) => y.repaid + y.interest)), 3);
    const top = ticks.at(-1) || 1;
    const plot = HEIGHT - TOP - BOTTOM;
    const y = (value: number) => TOP + plot * (1 - value / top);
    const slot = (width - LEFT) / years.length;
    const bar = Math.min(28, slot * 0.62);
    const every = Math.ceil(36 / slot);
    const pick = (e: PointerEvent) => {
      const box = (e.currentTarget as Element).getBoundingClientRect();
      choose(Math.floor((e.clientX - box.left - LEFT) / slot));
    };
    const key = (e: KeyboardEvent) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!step) return;
      e.preventDefault();
      choose(shown + step);
    };
    return html`
      <svg viewBox="0 0 ${width} ${HEIGHT}" height=${HEIGHT} tabindex="0" role="img" aria-label=${t("loan.plan_label")} @click=${pick} @keydown=${key}>
        <rect class="band" x=${LEFT + slot * shown} y=${TOP} width=${slot} height=${plot} rx="4"></rect>
        ${ticks.map((v) => svg`<line class="rule" x1=${LEFT} x2=${width} y1=${y(v)} y2=${y(v)}></line>
          <text x=${LEFT - 8} y=${y(v) + 4} text-anchor="end">${format.axis(v, top)}</text>`)}
        ${years.map((item, i) => {
          const center = LEFT + slot * (i + 0.5);
          const left = center - bar / 2;
          const middle = y(item.repaid);
          const end = y(item.repaid + item.interest);
          const two = item.repaid > 0 && item.interest > 0;
          const height = (h: number) => Math.max(1, h);
          return svg`${item.repaid > 0 ? svg`<path class="repaid" d=${column(left, middle + (two ? GAP : 0), bar, height(y(0) - middle - (two ? GAP : 0)), !two)}></path>` : nothing}
            ${item.interest > 0 ? svg`<path class="interest" d=${column(left, middle - height(middle - end), bar, height(middle - end), true)}></path>` : nothing}
            ${i === shown || (i % every === 0 && Math.abs(i - shown) >= every) ? svg`<text class=${i === shown ? "on" : ""} x=${Math.min(center, width - 14)} y=${HEIGHT - 6} text-anchor="middle">${item.year}</text>` : nothing}`;
        })}
      </svg>
      ${this.table(years[shown])}`;
  }

  private table(year: ReturnType<typeof planYears>[number]) {
    const { t, format } = this;
    const cells = (m: { repaid: number; interest: number; balance: number }) =>
      [m.repaid + m.interest, m.repaid, m.interest, m.balance].map((n) => html`<td class="num">${format.decimal(n)}</td>`);
    return html`<table aria-live="polite">
      <thead><tr><th scope="col">${year.year}</th><th scope="col">${t("loan.paid")}</th>
        <th scope="col"><i class="key repaid"></i>${t("loan.repayment")}</th><th scope="col"><i class="key interest"></i>${t("loan.interest_paid")}</th><th scope="col">${t("loan.balance")}</th></tr></thead>
      <tbody>
        ${year.months.map(
          (m) => html`<tr><th scope="row">${format.shortMonth(m.key)}</th>${cells(m)}</tr>
            ${m.extra || m.drawn
              ? html`<tr class="note soft"><td colspan="5">${[
                  m.extra ? `${t("loan.extra")} ${format.money(m.extra)}` : "",
                  m.drawn ? `${t("loan.draw")} ${format.money(m.drawn)}` : "",
                ].filter(Boolean).join(" · ")}</td></tr>`
              : nothing}`
        )}
        <tr class="sum"><th scope="row">${t("loan.together")}</th>${cells(year)}</tr>
      </tbody>
    </table>`;
  }
}
