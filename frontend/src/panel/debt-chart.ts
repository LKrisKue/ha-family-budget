import { LitElement, css, html, nothing, svg } from "lit";
import { property, state } from "lit/decorators.js";
import type { Format } from "../lib/format.ts";
import type { LoanMonth } from "../lib/loans.ts";
import { axisTicks } from "../lib/stats.ts";
import type { Translate } from "../shared/i18n.ts";
import { base } from "../styles/base.ts";

const HEIGHT = 200;
const TOP = 10;
const BOTTOM = 24;
const LEFT = 48;
const RIGHT = 8;

/** Debt at the end of each month: a solid line until now, dashed where it is expected */
export class DebtChart extends LitElement {
  @property({ attribute: false }) months: LoanMonth[] = [];
  @property({ attribute: false }) t!: Translate;
  @property({ attribute: false }) format!: Format;
  @state() private active = -1;
  @state() private width = 600;

  private resize = new ResizeObserver(([entry]) => (this.width = Math.max(240, entry.contentRect.width)));

  static styles = [
    base,
    css`
      :host { display: block; }
      svg { display: block; width: 100%; touch-action: pan-y; cursor: pointer; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      .rule { stroke: var(--border); stroke-width: 1; }
      .line { fill: none; stroke: var(--series-1); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .line--ahead { stroke-dasharray: 2 6; }
      .cross { stroke: var(--ink-soft); stroke-width: 1; }
      .dot { fill: var(--series-1); stroke: var(--surface); stroke-width: 2; }
      .read { display: flex; justify-content: space-between; gap: var(--sp-3); margin-bottom: var(--sp-1); }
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

  /** Without a pointer: the running month */
  private get shown(): number {
    const now = this.months.findIndex((m) => m.forecast);
    return this.active >= 0 ? Math.min(this.active, this.months.length - 1) : now < 0 ? this.months.length - 1 : now;
  }

  private step(): number {
    return (this.width - LEFT - RIGHT) / Math.max(1, this.months.length - 1);
  }

  private onPointer = (e: PointerEvent): void => {
    const box = (e.currentTarget as Element).getBoundingClientRect();
    this.active = Math.min(this.months.length - 1, Math.max(0, Math.round((e.clientX - box.left - LEFT) / this.step())));
  };

  private onKey = (e: KeyboardEvent): void => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    this.active = Math.min(this.months.length - 1, Math.max(0, this.shown + step));
  };

  render() {
    const { months, t, format, width } = this;
    if (months.length < 2) return nothing;
    const ticks = axisTicks(Math.max(...months.map((m) => m.balance)), 3);
    const top = ticks.at(-1) || 1;
    const y = (value: number) => TOP + (HEIGHT - TOP - BOTTOM) * (1 - value / top);
    const x = (i: number) => LEFT + this.step() * i;
    const points = months.map((m, i) => `${x(i).toFixed(1)},${y(m.balance).toFixed(1)}`);
    const split = months.findIndex((m) => m.forecast);
    const past = split < 0 ? points : points.slice(0, split);
    const ahead = split < 0 ? [] : points.slice(Math.max(0, split - 1));
    const shown = this.shown;
    // Every January, thinned out until the years fit side by side
    const januaries = months.flatMap((m, i) => (m.key.endsWith("-01") ? [i] : []));
    const every = Math.ceil((januaries.length * 44) / (width - LEFT));
    return html`
      <p class="read small"><span>${format.month(months[shown].key)}${months[shown].forecast ? html` <span class="soft">${t("loan.forecast")}</span>` : nothing}</span>
        <strong class="num">${format.money(months[shown].balance)}</strong></p>
      <svg viewBox="0 0 ${width} ${HEIGHT}" height=${HEIGHT} tabindex="0" role="img" aria-label=${t("loan.chart_label")}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${(e: PointerEvent) => e.pointerType === "mouse" && (this.active = -1)}>
        ${ticks.map((v) => svg`<line class="rule" x1=${LEFT} x2=${width} y1=${y(v)} y2=${y(v)}></line>
          <text x=${LEFT - 8} y=${y(v) + 4} text-anchor="end">${format.axis(v, top)}</text>`)}
        ${januaries.filter((_, n) => n % every === 0).map((i) => svg`<text x=${Math.min(x(i), width - 14)} y=${HEIGHT - 6} text-anchor="middle">${months[i].key.slice(0, 4)}</text>`)}
        <line class="cross" x1=${x(shown)} x2=${x(shown)} y1=${TOP} y2=${HEIGHT - BOTTOM}></line>
        <polyline class="line" points=${past.join(" ")}></polyline>
        <polyline class="line line--ahead" points=${ahead.join(" ")}></polyline>
        <circle class="dot" cx=${x(shown)} cy=${y(months[shown].balance)} r="5"></circle>
      </svg>`;
  }
}
