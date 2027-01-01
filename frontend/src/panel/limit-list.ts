import { css, html } from "lit";
import type { Format } from "../lib/format.ts";
import type { LimitStatus } from "../lib/limits.ts";
import type { Translate } from "../shared/i18n.ts";

export const limitStyles = css`
  .limit { display: grid; gap: 2px; }
  .limit__line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
  .limit__left { font-weight: 600; }
  .limit__left--over { color: var(--danger); }
  .limit__bar { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
  .limit__bar i { display: block; height: 100%; border-radius: 4px; background: var(--accent); }
  .limit__bar i.over { background: var(--danger); }
`;

/** One limit: what is left, and a bar of what is used */
export const limitRow = (s: LimitStatus, t: Translate, format: Format, note: unknown = null) => {
  const over = s.left < -0.005;
  return html`<div class="limit">
    <p class="limit__line"><span>${s.category.name}</span>
      <span class="limit__left num ${over ? "limit__left--over" : ""}">${t(over ? "limit.over" : "limit.left", { amount: format.money(Math.abs(s.left)) })}</span></p>
    <div class="limit__bar"><i class=${over ? "over" : ""} style="width:${Math.max(0, Math.min(100, (s.spent / s.limit) * 100))}%"></i></div>
    <p class="limit__line soft small"><span class="num">${t("limit.of", { spent: format.money(s.spent), limit: format.money(s.limit) })}</span>${note ?? ""}</p>
  </div>`;
};
