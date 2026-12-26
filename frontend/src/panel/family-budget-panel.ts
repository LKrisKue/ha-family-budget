import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { createFormat, type Format } from "../lib/format.ts";
import { createTranslator, type Translate } from "../shared/i18n.ts";
import { icon, mdiCashPlus, mdiChartBar, mdiClose, mdiCog, mdiLock, mdiPlus, mdiReceiptText, mdiScaleBalance } from "../shared/icons.ts";
import { BudgetStore, type Notice } from "../shared/store.ts";
import type { HomeAssistant, PanelInfo, Route } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { tokens } from "../styles/tokens.ts";
import { shiftMonth } from "../lib/dates.ts";
import type { BudgetSheet } from "./sheet.ts";
import type { ShowCategory } from "./stats-view.ts";

/** Tab → last part of the address (/budget/daten) */
const TABS = { overview: "uebersicht", expenses: "ausgaben", income: "einnahmen", stats: "analysen", settings: "einstellungen" } as const;
type Tab = keyof typeof TABS;
const TAB_ICONS: Record<Tab, string> = { overview: mdiScaleBalance, expenses: mdiReceiptText, income: mdiCashPlus, stats: mdiChartBar, settings: mdiCog };
const WIDE = 800;
const TAB_IDS = Object.keys(TABS) as Tab[];
/** Settings are behind the cog instead */
const MAIN_TABS = TAB_IDS.filter((id) => id !== "settings");

/** Swiping means something else here */
const NO_SWIPE = "input, select, textarea, dialog, .table-wrap, .chips, svg";

/** The "Budget" panel in Home Assistant's sidebar. Home Assistant sets hass, narrow, route and panel. */
export class FamilyBudgetPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) route?: Route;
  @property({ attribute: false }) panel?: PanelInfo;
  @state() private localTab: Tab = "overview";
  @state() private wide = false;
  /** Quick entry from anywhere */
  @state() private booking = false;
  @state() private preset?: ShowCategory;

  private touch?: { x: number; y: number; at: number };

  private resize = new ResizeObserver(([entry]) => (this.wide = entry.contentRect.width >= WIDE));

  private shownNotice?: Notice;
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
      .cog { border-color: transparent; background: none; color: var(--ink-soft); }
      .cog[aria-current="page"] { color: var(--accent); }
      .add { border-color: var(--ink); background: var(--ink); color: var(--surface); }
      .tabbar {
        position: sticky;
        bottom: 0;
        z-index: 2;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        padding: var(--sp-1) var(--sp-1) env(safe-area-inset-bottom);
        border-top: 1px solid var(--border);
        background: var(--app-header-background-color, var(--surface));
      }
      .tabbar button { display: grid; justify-items: center; gap: 2px; min-width: 0; padding: var(--sp-2) 0; border: 0; background: none; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; cursor: pointer; }
      .tabbar svg { width: 24px; height: 24px; }
      .tabbar button[aria-current="page"] { color: var(--ink); font-weight: 600; }
      .tabbar button[aria-current="page"] svg { color: var(--accent); }
      .notice {
        position: fixed;
        left: 50%;
        bottom: calc(env(safe-area-inset-bottom) + 84px);
        inset-block-start: auto;
        inset-inline-end: auto;
        align-items: center;
        gap: var(--sp-2);
        width: max-content;
        margin: 0;
        border: 0;
        max-width: calc(100vw - 32px);
        padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4);
        transform: translateX(-50%);
        border-radius: var(--r-field);
        background: var(--ink);
        color: var(--surface);
        box-shadow: 0 4px 16px rgb(0 0 0 / 0.3);
      }
      .notice:popover-open { display: flex; }
      .notice button { flex: none; min-height: 40px; padding: 0 var(--sp-3); border: 0; background: none; font-weight: 600; cursor: pointer; }
      .notice button svg { display: block; width: 20px; height: 20px; }
      .notice .undo { text-decoration: underline; text-underline-offset: 3px; }
      .notice--error { background: var(--danger); color: #fff; }
      main { max-width: 1200px; min-height: calc(100vh - 130px); margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      fb-month-nav { margin-bottom: var(--sp-4); }
      main.slim { max-width: 760px; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    this.resize.observe(this);
    if (this.hass) this.store.connect(this.hass);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
    this.resize.disconnect();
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
    this.toggleAttribute("dark", !!this.hass.themes?.darkMode);
    if (this.isConnected) this.store.connect(this.hass);
  }

  protected updated(): void {
    // As a popover the notice is visible above an open sheet, too
    const { notice } = this.store;
    if (notice === this.shownNotice) return;
    this.shownNotice = notice;
    const bar = this.renderRoot.querySelector<HTMLElement>(".notice");
    if (bar?.matches(":popover-open")) bar.hidePopover();
    bar?.showPopover();
  }

  private get tab(): Tab {
    if (!this.route) return this.localTab;
    const segment = this.route.path.split("/").filter(Boolean)[0];
    return TAB_IDS.find((id) => TABS[id] === segment) ?? "overview";
  }

  private go(tab: Tab): void {
    this.localTab = tab;
    if (tab !== "expenses") this.preset = undefined;
    if (this.route && this.panel) {
      history.pushState(null, "", `/${this.panel.url_path}/${TABS[tab]}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
    window.scrollTo(0, 0);
  }

  private showCategory = (e: CustomEvent<ShowCategory>): void => {
    this.preset = e.detail;
    this.go("expenses");
  };

  // ─── Swipe to change the month ───────────────────────────────────────────

  private onTouchStart = (e: TouchEvent): void => {
    const blocked = e.composedPath().some((n) => n instanceof Element && n.matches(NO_SWIPE));
    const { clientX: x, clientY: y } = e.touches[0];
    this.touch = blocked || e.touches.length > 1 || this.tab === "settings" ? undefined : { x, y, at: e.timeStamp };
  };

  private onTouchEnd = (e: TouchEvent): void => {
    const start = this.touch;
    this.touch = undefined;
    if (!start || !this.store.data) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy) && e.timeStamp - start.at < 900) {
      this.store.showMonth(shiftMonth(this.store.month, dx < 0 ? 1 : -1));
    }
  };

  private view(tab: Tab) {
    const { store, t, format } = this;
    if (tab === "settings") return html`<fb-settings-view .store=${store} .t=${t} .format=${format}></fb-settings-view>`;
    return html`<fb-month-nav .store=${store} .t=${t} .format=${format}></fb-month-nav>
      ${tab === "expenses"
        ? html`<fb-expenses-view .preset=${this.preset} .store=${store} .t=${t} .format=${format}></fb-expenses-view>`
        : tab === "income"
          ? html`<fb-income-view .store=${store} .t=${t} .format=${format}></fb-income-view>`
          : tab === "stats"
            ? html`<fb-stats-view .store=${store} .t=${t} .format=${format} @show-category=${this.showCategory}></fb-stats-view>`
            : html`<fb-overview-view .store=${store} .t=${t} .format=${format}></fb-overview-view>`}`;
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

  private tabs(withIcons: boolean) {
    const tab = this.tab;
    return MAIN_TABS.map(
      (id) => html`<button type="button" aria-current=${id === tab ? "page" : "false"} @click=${() => this.go(id)}>
        ${withIcons ? icon(TAB_ICONS[id]) : nothing}<span>${this.t(`tab.${id}`)}</span>
      </button>`
    );
  }

  private noticeBar() {
    const { notice } = this.store;
    if (!notice) return nothing;
    const undo = () => {
      this.store.tell();
      void this.store.attempt(notice.undo!);
    };
    return html`<div popover="manual" class="notice ${notice.error ? "notice--error" : ""}" role=${notice.error ? "alert" : "status"}>
      <span>${notice.text}</span>
      ${notice.undo ? html`<button type="button" class="undo" @click=${undo}>${this.t("common.undo")}</button>` : nothing}
      <button type="button" aria-label=${this.t("common.close")} @click=${() => this.store.tell()}>${icon(mdiClose)}</button>
    </div>`;
  }

  private bookingSheet() {
    if (!this.booking) return nothing;
    const { store, t, format } = this;
    return html`<fb-sheet class="quick" .heading=${t("booking.new")} .closeLabel=${t("common.close")} @closed=${() => (this.booking = false)}>
      <fb-booking-form .store=${store} .t=${t} .format=${format}
        @done=${() => this.renderRoot.querySelector<BudgetSheet>("fb-sheet.quick")?.close()}></fb-booking-form>
    </fb-sheet>`;
  }

  render() {
    const { store, t } = this;
    const ready = !!store.data?.people.length;
    const slim = !ready || this.tab === "settings" || this.tab === "expenses";
    return html`
      <div class="topbar">
        ${this.narrow ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : nothing}
        <h1>${store.data?.household.name ?? "Budget"}</h1>
        ${ready && this.wide ? html`<nav class="tabs" aria-label=${t("nav.label")}>${this.tabs(false)}</nav>` : nothing}
        ${ready && store.data!.household.variable_enabled
          ? html`<button type="button" class="icon-btn add" aria-label=${t("booking.new")} @click=${() => (this.booking = true)}>${icon(mdiPlus)}</button>`
          : nothing}
        ${ready
          ? html`<button type="button" class="icon-btn cog" aria-label=${t("tab.settings")} aria-current=${this.tab === "settings" ? "page" : "false"}
              @click=${() => this.go("settings")}>${icon(mdiCog)}</button>`
          : nothing}
      </div>
      <main class=${slim ? "slim" : ""} @touchstart=${{ handleEvent: this.onTouchStart, passive: true }} @touchend=${this.onTouchEnd}>${this.content()}</main>
      ${ready && !this.wide ? html`<nav class="tabbar" aria-label=${t("nav.label")}>${this.tabs(true)}</nav>` : nothing}
      ${ready ? this.bookingSheet() : nothing}${this.noticeBar()}
    `;
  }
}
