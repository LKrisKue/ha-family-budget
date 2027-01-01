import { LitElement, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { createTranslator } from "../shared/i18n.ts";
import type { HomeAssistant } from "../shared/types.ts";
import type { CardConfig } from "./family-budget-card.ts";

const SCHEMA = [
  { name: "title", selector: { text: {} } },
  { name: "show_settlement", selector: { boolean: {} } },
  { name: "show_limits", selector: { boolean: {} } },
] as const;

/** The card's settings in the dashboard editor */
export class FamilyBudgetCardEditor extends LitElement {
  @state() hass?: HomeAssistant;
  @state() private config?: CardConfig;

  setConfig(config: CardConfig): void {
    this.config = config;
  }

  private changed(e: CustomEvent<{ value: CardConfig }>): void {
    e.stopPropagation();
    const config = { ...e.detail.value };
    // Only what differs from the default ends up in the dashboard
    if (!config.title) delete config.title;
    if (config.show_settlement) delete config.show_settlement;
    if (config.show_limits) delete config.show_limits;
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.config || !this.hass) return nothing;
    const t = createTranslator(this.hass.locale?.language ?? this.hass.language ?? "de");
    return html`<ha-form .hass=${this.hass} .schema=${SCHEMA} .data=${{ show_settlement: true, show_limits: true, ...this.config }}
      .computeLabel=${(s: (typeof SCHEMA)[number]) => t(`card.${s.name}`)} @value-changed=${this.changed}></ha-form>`;
  }
}
