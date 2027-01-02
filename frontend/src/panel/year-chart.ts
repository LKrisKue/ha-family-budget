import { LitElement, css, html, nothing, svg } from "lit";
import { property, state } from "lit/decorators.js";
import type { Format } from "../lib/format.ts";
import { monthOf } from "../lib/dates.ts";
import { SERIES, axisTicks, elapsed, spent, type Series, type YearMonth } from "../lib/stats.ts";
import type { Translate } from "../shared/i18n.ts";
import { base } from "../styles/base.ts";

const HEIGHT = 240;
const TOP = 10;
const BOTTOM = 24;
const LEFT = 56;
const GAP = 2;

/** Rounded only at the end away from the baseline */
export const column = (x: number, y: number, w: number, h: number, rounded: boolean): string => {
  const r = rounded ? Math.min(4, h, w / 2) : 0;
  return `M${x} ${y + h}V${y + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${y + h}z`;
};

/**
 * Expenses of a year as stacked columns, income as a line. The month under the pointer (or tapped, or reached
 * with the arrow keys) is spelled out in the legend, so nothing depends on hovering.
 */
export class YearChart extends LitElement {
  @property({ attribute: false }) months: YearMonth[] = [];
  @property({ attribute: false }) t!: Translate;
  @property({ attribute: false }) format!: Format;
  /** Month shown while nothing is pointed at */
  @property() month = "";
  @state() private active = -1;
  @state() private width = 600;

  private resize = new ResizeObserver(([entry]) => (this.width = Math.max(260, entry.contentRect.width)));

  static styles = [
    base,
    css`
      :host { display: block; }
      svg { display: block; width: 100%; touch-action: pan-y; cursor: pointer; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      text.on { fill: var(--ink); font-weight: 600; }
      .rule { stroke: var(--border); stroke-width: 1; }
      .band { fill: var(--surface-2); }
      .monthly { fill: var(--series-1); background: var(--series-1); }
      .periodic { fill: var(--series-2); background: var(--series-2); }
      .variable { fill: var(--series-3); background: var(--series-3); }
      .savings { fill: var(--series-4); background: var(--series-4); }
      .ahead { opacity: 0.35; }
      .line { fill: none; stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .dot { fill: var(--ink); stroke: var(--surface); stroke-width: 2; }
      table { width: 100%; margin-top: var(--sp-3); border-collapse: collapse; }
      th, td { padding: var(--sp-1) 0 var(--sp-1) var(--sp-3); text-align: right; }
      th:first-child { padding-left: 0; text-align: left; font-weight: 400; }
      thead th { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
      .sum > * { border-top: 1px solid var(--border); font-weight: 600 !important; }
      .key { display: inline-block; width: 12px; height: 12px; margin-right: var(--sp-2); border-radius: 3px; vertical-align: -1px; }
      .key--line { height: 2px; border-radius: 1px; background: var(--ink); vertical-align: 4px; }
      .minus { color: var(--danger); }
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

  private get shown(): number {
    return this.active >= 0 ? this.active : Math.max(0, this.months.findIndex((m) => m.key === this.month));
  }

  private onPointer = (e: PointerEvent): void => {
    const box = (e.currentTarget as Element).getBoundingClientRect();
    const slot = (box.width - LEFT) / 12;
    this.active = Math.min(11, Math.max(0, Math.floor((e.clientX - box.left - LEFT) / slot)));
  };

  private onKey = (e: KeyboardEvent): void => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    this.active = Math.min(11, Math.max(0, this.shown + step));
  };

  render() {
    const { t, format, months, width, shown } = this;
    const income = months.some((m) => m.income !== null);
    const max = Math.max(...months.map((m) => Math.max(spent(m), m.income ?? 0)));
    const ticks = axisTicks(max);
    const top = ticks.at(-1) || 1;
    const plot = HEIGHT - TOP - BOTTOM;
    const y = (value: number) => TOP + plot * (1 - value / top);
    const slot = (width - LEFT) / 12;
    const bar = Math.min(24, slot * 0.62);
    const center = (i: number) => LEFT + slot * (i + 0.5);
    const now = monthOf(new Date());
    const present = SERIES.filter((s) => months.some((m) => m[s]));

    const columns = months.map((m, i) => {
      // A refund can make a part negative; it is in the legend, a column cannot show it
      const parts = present.filter((s) => m[s] > 0);
      let below = 0;
      return parts.map((s, n) => {
        const from = y(below);
        below += m[s];
        // The gap towards the next part is taken off its own height
        const height = Math.max(1, from - y(below) - (n < parts.length - 1 ? GAP : 0));
        return svg`<path class=${m.key > now ? `${s} ahead` : s} d=${column(center(i) - bar / 2, from - height, bar, height, n === parts.length - 1)}></path>`;
      });
    });
    // Months without income are not entered yet; a line down to zero would say there was none
    const points = months.flatMap((m, i) => (m.income ? [`${center(i)},${y(m.income)}`] : [])).join(" ");

    return html`
      <svg viewBox="0 0 ${width} ${HEIGHT}" height=${HEIGHT} tabindex="0" role="img" aria-label=${t("stats.year_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${(e: PointerEvent) => e.pointerType === "mouse" && (this.active = -1)}>
        <rect class="band" x=${LEFT + slot * shown} y=${TOP} width=${slot} height=${plot} rx="4"></rect>
        ${ticks.map((v) => svg`<line class="rule" x1=${LEFT} x2=${width} y1=${y(v)} y2=${y(v)}></line>
          <text x=${LEFT - 8} y=${y(v) + 4} text-anchor="end">${format.axis(v, top)}</text>`)}
        ${columns}
        ${income
          ? svg`<polyline class="line" points=${points}></polyline>
              ${months[shown].income ? svg`<circle class="dot" cx=${center(shown)} cy=${y(months[shown].income!)} r="5"></circle>` : nothing}`
          : nothing}
        ${months.map((m, i) => svg`<text class=${i === shown ? "on" : ""} x=${center(i)} y=${HEIGHT - 6} text-anchor="middle">${slot < 34 ? format.shortMonth(m.key).slice(0, 1) : format.shortMonth(m.key)}</text>`)}
      </svg>
      ${this.legend(present, income, months[shown])}
    `;
  }

  /** Legend with the values of the shown month and of the whole year */
  private legend(present: Series[], income: boolean, month: YearMonth) {
    const { t, format, months } = this;
    const counted = elapsed(months, monthOf(new Date()));
    const last = counted.at(-1)!.key;
    // In January both columns would say the same
    const sums = counted.length > 1 || last !== month.key;
    const gaps = counted.filter((m) => !m.income).length;
    const row = (label: unknown, value: (m: YearMonth) => number | null, cls = "", known = true) => {
      const cell = (n: number | null) => html`<td class="num ${n !== null && n < -0.005 ? "minus" : ""}">${n === null ? "–" : format.money(n)}</td>`;
      return html`<tr class=${cls}><th scope="row">${label}</th>${cell(value(month))}${sums ? cell(known ? counted.reduce((a, m) => a + (value(m) ?? 0), 0) : null) : nothing}</tr>`;
    };
    return html`<table>
      <thead><tr><th></th><th scope="col">${format.shortMonth(month.key)}</th>${sums ? html`<th scope="col">${counted.length === months.length ? month.key.slice(0, 4) : t("stats.until", { month: format.shortMonth(last) })}</th>` : nothing}</tr></thead>
      <tbody>
        ${income ? row(html`<i class="key key--line"></i>${t("table.income")}`, (m) => m.income ?? 0) : nothing}
        ${present.map((s) => row(html`<i class="key ${s}"></i>${t(`stats.${s}`)}`, (m) => m[s]))}
        ${row(t("table.expenses"), spent, "sum")}
        ${income ? row(t("table.budget"), (m) => (m.income ? m.income - spent(m) : null), "sum", !gaps) : nothing}
      </tbody>
    </table>
    ${income && gaps && sums ? html`<p class="soft small">${t("stats.gaps")}</p>` : nothing}
    ${counted.length < months.length ? html`<p class="soft small">${t("stats.ahead")}</p>` : nothing}`;
  }
}
