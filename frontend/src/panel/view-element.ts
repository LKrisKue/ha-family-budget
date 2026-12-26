import { LitElement } from "lit";
import { property } from "lit/decorators.js";
import type { Format } from "../lib/format.ts";
import type { Translate } from "../shared/i18n.ts";
import type { BudgetStore } from "../shared/store.ts";

/** A view of the panel; redraws whenever the store changes. */
export class ViewElement extends LitElement {
  @property({ attribute: false }) store!: BudgetStore;
  @property({ attribute: false }) t!: Translate;
  @property({ attribute: false }) format!: Format;

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    this.requestUpdate(); // changes made while the element was not in the document
  }

  /** Access may be withdrawn at any time; a view on its way out must not draw without data */
  protected shouldUpdate(): boolean {
    return !!this.store.data;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
  }
}
