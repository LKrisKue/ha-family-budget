import { css, html } from "lit";
import { live } from "lit/directives/live.js";
import { csvRows, toCsv, type CsvKind } from "../lib/csv.ts";
import { isoDay } from "../lib/dates.ts";
import { saveFile } from "../shared/download.ts";
import { icon, mdiDownload } from "../shared/icons.ts";
import type { Household, Master, Mode } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

const LISTS: Master[] = ["people", "expense_categories", "income_categories", "payment_methods"];
const CSV: CsvKind[] = ["expenses", "specials", "bookings", "income"];

export class SettingsView extends ViewElement {
  static styles = [
    base,
    css`
      .option { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--sp-3); align-items: start; cursor: pointer; }
      .option input { width: 22px; height: 22px; margin: 2px 0 0; accent-color: var(--accent); }
      .option .soft { grid-column: 2; }
    `,
  ];

  private set(change: Partial<Household>): void {
    void this.store.attempt(() => this.store.setHousehold(change)).then(() => this.requestUpdate());
  }

  private household() {
    const { t } = this;
    const { name, mode, variable_enabled } = this.store.data!.household;
    const option = (value: Mode) => html`<label class="option">
      <input type="radio" name="mode" .checked=${live(mode === value)} @change=${() => this.set({ mode: value })} />
      <span>${t(`settings.${value}`)}</span><span class="soft small">${t(`settings.${value}_help`)}</span>
    </label>`;
    return html`<section class="card">
      <h2>${t("settings.household")}</h2>
      <label class="field">${t("master.name")}
        <input class="input" maxlength="80" autocomplete="off" .value=${live(name)}
          @change=${(e: Event) => {
            const input = e.target as HTMLInputElement;
            if (input.value.trim()) this.set({ name: input.value.trim() });
            else input.value = name;
          }} />
      </label>
      <div class="group" role="radiogroup" aria-labelledby="mode"><span class="label" id="mode">${t("settings.mode")}</span>${option("accrual")}${option("cash")}</div>
      <label class="option">
        <input type="checkbox" .checked=${live(variable_enabled)} @change=${(e: Event) => this.set({ variable_enabled: (e.target as HTMLInputElement).checked })} />
        <span><strong>${t("settings.variable")}</strong></span><span class="soft small">${t("settings.variable_help")}</span>
      </label>
    </section>`;
  }

  private exports() {
    const { t, store } = this;
    const data = store.data!;
    const today = isoDay(new Date());
    const json = () =>
      // Same format as the web app's backup, so either can read it
      saveFile(`familienbudget-${today}.json`, JSON.stringify({ format: 2, created_at: new Date().toISOString(), ...data }, null, 2), "application/json");
    const csv = (kind: CsvKind) =>
      saveFile(`familienbudget-${t(`csv.file_${kind}`)}-${today}.csv`, toCsv(csvRows(data, kind, (key) => t(key as "csv.month"), new Date()), t("csv.german") === "1"), "text/csv");
    const button = (label: string, action: () => Promise<void>) => html`<button type="button" class="btn" @click=${action}>${icon(mdiDownload)}${label}</button>`;
    return html`
      <section class="card">
        <h2>${t("export.title")}</h2>
        <p class="soft">${t("export.text")}</p>
        <div class="btn-row">${button(t("export.button"), json)}</div>
      </section>
      <section class="card">
        <h2>${t("csv.title")}</h2>
        <p class="soft">${t("csv.text")}</p>
        <div class="btn-row">${CSV.filter((k) => (k !== "bookings" || data.variable_expenses.length) && (k !== "specials" || [...data.monthly_expenses, ...data.periodic_expenses].some((r) => r.specials.length))).map((k) => button(t(`csv.${k}`), () => csv(k)))}</div>
      </section>`;
  }

  render() {
    const { store, t, format } = this;
    return html`<div class="stack">
      <h1>${t("tab.settings")}</h1>
      ${this.household()}
      ${LISTS.map((c) => html`<fb-master-list .collection=${c} .store=${store} .t=${t} .format=${format}></fb-master-list>`)}
      <fb-reminder-settings .store=${store} .t=${t} .format=${format}></fb-reminder-settings>
      ${this.exports()}
      <fb-import-card replace .store=${store} .t=${t} .format=${format}></fb-import-card>
    </div>`;
  }
}
