import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { icon, mdiPlus } from "../shared/icons.ts";
import { errorText } from "../shared/store.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

const MAX_PEOPLE = 10;

/** First start: take over a backup or begin fresh */
export class SetupView extends ViewElement {
  @state() private names = ["", ""];
  @state() private error = "";
  @state() private busy = false;

  static styles = [base, css`form { display: contents; } .btn { align-self: flex-start; }`];

  private submit = async (e: Event): Promise<void> => {
    e.preventDefault();
    this.busy = true;
    this.error = "";
    try {
      await this.store.start(this.names.map((n) => n.trim()).filter(Boolean));
    } catch (err) {
      this.error = errorText(err);
    }
    this.busy = false;
  };

  render() {
    const t = this.t;
    return html`<div class="stack">
      <h1>${t("setup.title")}</h1>
      <p class="soft">${t("setup.text")}</p>
      <fb-import-card .store=${this.store} .t=${t} .format=${this.format}></fb-import-card>
      <section class="card">
        <h2>${t("setup.fresh")}</h2>
        <p class="soft">${t("setup.fresh_text")}</p>
        <form @submit=${this.submit}>
          ${this.names.map(
            (name, i) => html`<label class="field">${t("setup.person", { n: i + 1 })}
              <input class="input" maxlength="80" autocomplete="off" .value=${name}
                @input=${(e: InputEvent) => (this.names = this.names.with(i, (e.target as HTMLInputElement).value))} />
            </label>`
          )}
          <button type="button" class="btn" ?disabled=${this.names.length >= MAX_PEOPLE} @click=${() => (this.names = [...this.names, ""])}>
            ${icon(mdiPlus)}${t("setup.add_person")}
          </button>
          ${this.error ? html`<p class="error-text" role="alert">${this.error}</p>` : nothing}
          <button class="btn btn--primary" ?disabled=${this.busy || !this.names.some((n) => n.trim())}>${t("setup.start")}</button>
        </form>
      </section>
    </div>`;
  }
}
