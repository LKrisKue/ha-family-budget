import { css, html, nothing } from "lit";
import type { Translate } from "../shared/i18n.ts";
import { icon, mdiClose } from "../shared/icons.ts";
import type { BudgetStore } from "../shared/store.ts";

/** Look shared by the panel's bar at the bottom and the notice inside the card */
export const noticeStyles = css`
  .notice {
    align-items: center;
    gap: var(--sp-2);
    padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4);
    border-radius: var(--r-field);
    background: var(--ink);
    color: var(--surface);
  }
  .notice span { flex: 1; }
  .notice button { flex: none; min-height: 40px; padding: 0 var(--sp-3); border: 0; background: none; font-weight: 600; cursor: pointer; }
  .notice button svg { display: block; width: 20px; height: 20px; }
  .notice .undo { text-decoration: underline; text-underline-offset: 3px; }
  .notice--error { background: var(--danger); color: #fff; }
`;

export const noticeContent = (store: BudgetStore, t: Translate) => {
  const { notice } = store;
  if (!notice) return nothing;
  const undo = () => {
    store.tell();
    void store.attempt(notice.undo!);
  };
  return html`<span>${notice.text}</span>
    ${notice.undo ? html`<button type="button" class="undo" @click=${undo}>${t("common.undo")}</button>` : nothing}
    <button type="button" aria-label=${t("common.close")} @click=${() => store.tell()}>${icon(mdiClose)}</button>`;
};
