import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { icon, mdiFileUpload } from "../shared/icons.ts";
import { errorText } from "../shared/store.ts";
import type { Collection, ImportSummary } from "../shared/types.ts";
import type { TextKey } from "../shared/i18n.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

/** Home Assistant accepts messages up to 4 MB */
const MAX_BYTES = 3_800_000;

/** Pick a backup, see what is in it, confirm. Home Assistant checks the file before anything changes. */
export class ImportCard extends ViewElement {
  /** There is data that would be replaced */
  @property({ type: Boolean }) replace = false;

  @state() private found?: { file: string; backup: unknown; summary: ImportSummary };
  @state() private error = "";
  @state() private busy = false;
  @state() private done = false;

  static styles = [
    base,
    css`
      .file { position: relative; align-self: flex-start; }
      .file input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
      .counts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .counts dd { text-align: right; }
    `,
  ];

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy = true;
    this.error = "";
    this.done = false;
    try {
      await action();
    } catch (e) {
      this.error = errorText(e);
    }
    this.busy = false;
  }

  private onFile = (e: Event): void => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    this.found = undefined;
    void this.run(async () => {
      let backup: unknown;
      try {
        backup = JSON.parse(await file.text());
      } catch {
        throw new Error(this.t("import.unreadable"));
      }
      if (new TextEncoder().encode(JSON.stringify(backup)).length > MAX_BYTES) throw new Error(this.t("import.too_big"));
      this.found = { file: file.name, backup, summary: await this.store.checkBackup(backup) };
    });
  };

  private confirm = (): void => {
    const { backup } = this.found!;
    void this.run(async () => {
      await this.store.importBackup(backup, this.replace);
      this.found = undefined;
      this.done = true;
    });
  };

  render() {
    const t = this.t;
    return html`<section class="card">
      <h2>${t("import.title")}</h2>
      <p class="soft">${t("import.text")}</p>
      ${this.found ? this.preview(this.found) : html`<label class="btn file">
            ${icon(mdiFileUpload)}${t("import.choose")}
            <input type="file" accept=".json,application/json" ?disabled=${this.busy} @change=${this.onFile} />
          </label>`}
      ${this.error ? html`<p class="error-text" role="alert">${this.error}</p>` : nothing}
      ${this.done ? html`<p role="status">${t("import.done")}</p>` : nothing}
    </section>`;
  }

  private preview({ file, summary }: { file: string; summary: ImportSummary }) {
    const t = this.t;
    const { first_month: from, last_month: to } = summary;
    return html`
      <h3>${t("import.found", { file })}</h3>
      <dl class="counts">
        ${(Object.entries(summary.counts) as [Collection, number][]).map(
          ([key, n]) => html`<dt>${t(`count.${key}` as TextKey)}${key === "people" ? html` <span class="soft">(${summary.people.join(", ")})</span>` : nothing}</dt>
            <dd class="num">${n}</dd>`
        )}
      </dl>
      ${from && to ? html`<p class="soft">${t("import.period", { from: this.format.month(from), to: this.format.month(to) })}</p>` : nothing}
      ${this.replace ? html`<p class="error-text">${t("import.replace_warning")}</p>` : nothing}
      <div class="btn-row">
        <button type="button" class="btn ${this.replace ? "btn--danger" : "btn--primary"}" ?disabled=${this.busy} @click=${this.confirm}>
          ${t(this.replace ? "import.confirm_replace" : "import.confirm")}
        </button>
        <button type="button" class="btn" ?disabled=${this.busy} @click=${() => (this.found = undefined)}>${t("import.cancel")}</button>
      </div>
    `;
  }
}
