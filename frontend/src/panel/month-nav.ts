import { css, html } from "lit";
import { monthOf, shiftMonth } from "../lib/dates.ts";
import { icon, mdiChevronLeft, mdiChevronRight } from "../shared/icons.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

/** Switches the month for all views; the name leads back to the current month. */
export class MonthNav extends ViewElement {
  static styles = [
    base,
    css`
      :host { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .name { border: 0; background: none; padding: var(--sp-2); font-size: var(--fs-title); font-weight: 600; cursor: pointer; }
    `,
  ];

  private step(n: number): void {
    this.store.showMonth(shiftMonth(this.store.month, n));
  }

  render() {
    const t = this.t;
    return html`
      <button type="button" class="icon-btn" aria-label=${t("month.previous")} @click=${() => this.step(-1)}>${icon(mdiChevronLeft)}</button>
      <button type="button" class="name" title=${t("month.today")} aria-live="polite" @click=${() => this.store.showMonth(monthOf(new Date()))}>
        ${this.format.month(this.store.month)}
      </button>
      <button type="button" class="icon-btn" aria-label=${t("month.next")} @click=${() => this.step(1)}>${icon(mdiChevronRight)}</button>
    `;
  }
}
