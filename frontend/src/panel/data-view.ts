import { css, html } from "lit";
import { icon, mdiDownload } from "../shared/icons.ts";
import type { Budget, Collection } from "../shared/types.ts";
import type { TextKey } from "../shared/i18n.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

/** Same format as the web app's backup, so either can read it */
const download = (data: Budget): void => {
  const now = new Date().toISOString();
  const url = URL.createObjectURL(
    new Blob([JSON.stringify({ format: 2, created_at: now, ...data }, null, 2)], { type: "application/json" })
  );
  const link = Object.assign(document.createElement("a"), { href: url, download: `familienbudget-${now.slice(0, 10)}.json` });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
};

export class DataView extends ViewElement {
  static styles = [
    base,
    css`
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
      .btn { align-self: flex-start; }
    `,
  ];

  render() {
    const t = this.t;
    const { household: _, ...collections } = this.store.data!;
    return html`<div class="stack">
      <section class="card">
        <h2>${t("data.stored")}</h2>
        <dl class="counts">
          ${(Object.entries(collections) as [Collection, unknown[]][]).map(
            ([key, rows]) => html`<dt>${t(`count.${key}` as TextKey)}</dt><dd class="num">${rows.length}</dd>`
          )}
        </dl>
      </section>
      <section class="card">
        <h2>${t("export.title")}</h2>
        <p class="soft">${t("export.text")}</p>
        <button type="button" class="btn" @click=${() => download(this.store.data!)}>${icon(mdiDownload)}${t("export.button")}</button>
      </section>
      <fb-import-card replace .store=${this.store} .t=${t} .format=${this.format}></fb-import-card>
    </div>`;
  }
}
