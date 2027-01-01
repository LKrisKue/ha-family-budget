import { LitElement, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { addUp, calculate, transfers } from "../lib/calculations.ts";
import { monthOf } from "../lib/dates.ts";
import { createFormat, type Format } from "../lib/format.ts";
import { daysLeftIn, limitsIn } from "../lib/limits.ts";
import { limitRow, limitStyles } from "../panel/limit-list.ts";
import { noticeContent, noticeStyles } from "../panel/notice-bar.ts";
import { createTranslator, type Translate } from "../shared/i18n.ts";
import { icon, mdiArrowRight, mdiScaleBalance } from "../shared/icons.ts";
import { BudgetStore } from "../shared/store.ts";
import type { HomeAssistant } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { tokens } from "../styles/tokens.ts";

export interface CardConfig {
  type: string;
  title?: string;
  show_settlement?: boolean;
  show_limits?: boolean;
}

/**
 * Quick entry on a dashboard.
 *
 *   type: custom:family-budget-card
 *   title: Einkauf buchen      # optional
 *   show_settlement: false     # optional, default true
 *   show_limits: false         # optional, default true
 *
 * For users without access the card hides itself, so it can stay on a dashboard for everybody.
 */
export class FamilyBudgetCard extends LitElement {
  /** Set by Home Assistant while the dashboard is edited */
  @property({ type: Boolean }) preview = false;
  @state() private config?: CardConfig;

  private store = new BudgetStore();
  private _hass?: HomeAssistant;
  private locale = "";
  private t: Translate = createTranslator("de");
  private format: Format = createFormat("de", "EUR");

  static styles = [
    tokens,
    base,
    noticeStyles,
    limitStyles,
    css`
      :host { display: block; }
      :host([hidden]) { display: none; }
      ha-card { display: flex; flex-direction: column; gap: var(--sp-4); height: 100%; padding: var(--sp-4); }
      .head { display: flex; align-items: center; gap: var(--sp-3); }
      .head h2 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .settle { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); color: var(--ink-soft); font-size: 0.9375rem; }
      .settle span:first-child { display: inline-flex; align-items: center; gap: var(--sp-1); }
      .settle svg { width: 16px; height: 16px; }
      .limits { display: grid; gap: var(--sp-3); }
      .notice { display: flex; }
    `,
  ];

  setConfig(config: CardConfig): void {
    this.config = config;
  }

  // Not reactive on purpose: Home Assistant sets it on every state change in the house
  set hass(hass: HomeAssistant) {
    this._hass = hass;
    const language = hass.locale?.language ?? hass.language ?? "de";
    const currency = hass.config?.currency ?? "EUR";
    if (this.locale !== language + currency) {
      this.locale = language + currency;
      this.t = createTranslator(language);
      this.format = createFormat(language, currency);
      this.requestUpdate();
    }
    if (this.isConnected) this.store.connect(hass);
  }

  getCardSize(): number {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  static getStubConfig(): Partial<CardConfig> {
    return {};
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("family-budget-card-editor");
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    if (this._hass) this.store.connect(this._hass);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
    this.store.disconnect();
  }

  protected updated(): void {
    const hide = this.store.denied && !this.preview;
    if (this.hidden === hide) return;
    this.hidden = hide;
    // Lets the dashboard close the gap
    this.dispatchEvent(new CustomEvent("card-visibility-changed", { bubbles: true, composed: true }));
  }

  private openPanel(): void {
    history.pushState(null, "", "/budget");
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  private settlement() {
    const { t, format } = this;
    const data = this.store.data!;
    // Always the running month, also when the card stays open over the turn of the month
    const r = calculate(data, monthOf(new Date()));
    if (!r.totalIncome) return nothing;
    const list = transfers(data.people, addUp(r.baseLoad.balance, r.consumption.balance));
    return html`<div>${
      list.length
        ? list.map((x) => html`<p class="settle"><span>${x.from.name} ${icon(mdiArrowRight)} ${x.to.name}</span><span class="num">${format.money(x.amount)}</span></p>`)
        : html`<p class="settle">${t("settle.even")}</p>`
    }</div>`;
  }

  private limits() {
    const today = new Date();
    const key = monthOf(today);
    const list = limitsIn(this.store.data!, key);
    if (!list.length) return nothing;
    const days = daysLeftIn(key, today)!;
    return html`<div class="limits">
      ${list.map((s) => limitRow(s, this.t, this.format))}
      <p class="soft small">${this.t(days === 1 ? "limit.last_day" : "limit.days", { n: days })}</p>
    </div>`;
  }

  private body() {
    const { store, t, format } = this;
    if (store.denied) return html`<p class="soft">${t("denied.title")}</p>`;
    if (store.fatal) return html`<p class="error-text">${t("common.error", { message: store.fatal })}</p>`;
    if (!store.data) return html`<p class="soft">${t("common.loading")}</p>`;
    if (!store.data.people.length) return html`<p class="soft">${t("card.not_set_up")}</p>`;
    return html`
      ${this.config!.show_settlement === false ? nothing : this.settlement()}
      ${this.config!.show_limits === false ? nothing : this.limits()}
      ${store.data.household.variable_enabled
        ? html`<fb-card-booking-form compact .store=${store} .t=${t} .format=${format}></fb-card-booking-form>`
        : html`<p class="soft">${t("card.off")}</p>`}
      ${store.notice ? html`<div class="notice ${store.notice.error ? "notice--error" : ""}" role=${store.notice.error ? "alert" : "status"}>${noticeContent(store, t)}</div>` : nothing}
    `;
  }

  render() {
    if (!this.config) return nothing;
    return html`<ha-card>
      <div class="head">
        <h2>${this.config.title || this.t("booking.new")}</h2>
        ${this.store.data ? html`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${this.t("card.open")} @click=${this.openPanel}>${icon(mdiScaleBalance)}</button>` : nothing}
      </div>
      ${this.body()}
    </ha-card>`;
  }
}
