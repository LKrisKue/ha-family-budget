import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { createFormat, type Format } from "../lib/format.ts";
import { createTranslator, type Translate } from "../shared/i18n.ts";
import { icon, mdiLock } from "../shared/icons.ts";
import { BudgetStore } from "../shared/store.ts";
import type { HomeAssistant, PanelInfo, Route } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { tokens } from "../styles/tokens.ts";

/** Tab → last part of the address (/budget/daten) */
const TABS = { overview: "uebersicht", data: "daten" } as const;
type Tab = keyof typeof TABS;
const TAB_IDS = Object.keys(TABS) as Tab[];

/** The "Budget" panel in Home Assistant's sidebar. Home Assistant sets hass, narrow, route and panel. */
export class FamilyBudgetPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) route?: Route;
  @property({ attribute: false }) panel?: PanelInfo;
  @state() private localTab: Tab = "overview";

  private store = new BudgetStore();
  private locale = "";
  private t: Translate = createTranslator("de");
  private format: Format = createFormat("de", "EUR");

  static styles = [
    tokens,
    base,
    css`
      :host { display: block; min-height: 100%; background: var(--bg); }
      .topbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sp-2) var(--sp-4);
        min-height: 56px;
        padding: var(--sp-2) var(--sp-4);
        background: var(--app-header-background-color, var(--surface));
        color: var(--app-header-text-color, var(--ink));
        border-bottom: 1px solid var(--border);
      }
      .topbar ha-menu-button:not(:defined) { display: none; }
      .topbar h1 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 22px; }
      .tabs { display: flex; gap: var(--sp-1); padding: var(--sp-1); border-radius: 12px; background: var(--surface-2); }
      .tabs button { min-height: 40px; padding: 0 var(--sp-4); border: 0; border-radius: 9px; background: none; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      .tabs button[aria-current="page"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
      main { max-width: 1200px; margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      main.slim { max-width: 640px; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    if (this.hass) this.store.connect(this.hass);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
    this.store.disconnect();
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("hass") || !this.hass) return;
    const language = this.hass.locale?.language ?? this.hass.language ?? "de";
    const currency = this.hass.config?.currency ?? "EUR";
    if (this.locale !== language + currency) {
      this.locale = language + currency;
      this.t = createTranslator(language);
      this.format = createFormat(language, currency);
    }
    if (this.isConnected) this.store.connect(this.hass);
  }

  private get tab(): Tab {
    if (!this.route) return this.localTab;
    const segment = this.route.path.split("/").filter(Boolean)[0];
    return TAB_IDS.find((id) => TABS[id] === segment) ?? "overview";
  }

  private go(tab: Tab): void {
    this.localTab = tab;
    if (this.route && this.panel) {
      history.pushState(null, "", `/${this.panel.url_path}/${TABS[tab]}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
    window.scrollTo(0, 0);
  }

  private view(tab: Tab) {
    return tab === "data"
      ? html`<fb-data-view .store=${this.store} .t=${this.t} .format=${this.format}></fb-data-view>`
      : html`<fb-overview-view .store=${this.store} .t=${this.t} .format=${this.format}></fb-overview-view>`;
  }

  private content() {
    const { t, store } = this;
    if (store.denied) return html`<div class="message">${icon(mdiLock)}<h1>${t("denied.title")}</h1><p class="soft">${t("denied.text")}</p></div>`;
    if (store.fatal)
      return html`<div class="message"><p>${t("common.error", { message: store.fatal })}</p>
        <button type="button" class="btn" @click=${() => location.reload()}>${t("common.retry")}</button></div>`;
    if (!store.data) return html`<div class="message" role="status">${t("common.loading")}</div>`;
    if (!store.data.people.length) return html`<fb-setup-view .store=${store} .t=${t} .format=${this.format}></fb-setup-view>`;
    return this.view(this.tab);
  }

  render() {
    const ready = !!this.store.data?.people.length;
    const tab = this.tab;
    return html`
      <div class="topbar">
        ${this.narrow ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : nothing}
        <h1>${this.store.data?.household.name ?? "Budget"}</h1>
        ${ready
          ? html`<nav class="tabs" aria-label=${this.t("nav.label")}>
              ${TAB_IDS.map(
                (id) => html`<button type="button" aria-current=${id === tab ? "page" : "false"} @click=${() => this.go(id)}>${this.t(`tab.${id}`)}</button>`
              )}
            </nav>`
          : nothing}
      </div>
      <main class=${ready && tab === "overview" ? "" : "slim"}>${this.content()}</main>
    `;
  }
}
