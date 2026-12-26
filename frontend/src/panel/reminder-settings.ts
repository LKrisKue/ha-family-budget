import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import type { Reminders } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

const DAYS = [7, 14, 30, 60];

export class ReminderSettings extends ViewElement {
  @state() private value?: Reminders;
  @state() private busy = false;

  static styles = [
    base,
    css`
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; cursor: pointer; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
      .btn { align-self: flex-start; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  private load(): Promise<boolean> {
    return this.store.attempt(async () => (this.value = await this.store.reminders()));
  }

  private async save(change: Partial<Reminders>): Promise<void> {
    const next = { ...this.value!, ...change };
    this.value = next;
    // After a failure show what is really stored
    if (!(await this.store.attempt(() => this.store.setReminders(next.recipients, next.days)))) await this.load();
  }

  private async test(): Promise<void> {
    this.busy = true;
    await this.store.attempt(() => this.store.testReminders(), { text: this.t("remind.sent") });
    this.busy = false;
  }

  render() {
    const { t, value } = this;
    if (!value) return nothing;
    const { recipients, days, options } = value;
    const toggle = (action: string, on: boolean) =>
      this.save({ recipients: on ? [...recipients, action] : recipients.filter((r) => r !== action) });
    return html`<section class="card">
      <h2>${t("remind.title")}</h2>
      <p class="soft">${t("remind.text")}</p>
      ${options.length
        ? html`<div class="group" role="group" aria-labelledby="who"><span class="label" id="who">${t("remind.recipients")}</span>
            ${options.map(
              (o) => html`<label class="check"><input type="checkbox" .checked=${live(recipients.includes(o.action))}
                @change=${(e: Event) => toggle(o.action, (e.target as HTMLInputElement).checked)} />${o.name}</label>`
            )}</div>`
        : html`<p>${t("remind.none")}</p>`}
      ${recipients.length
        ? html`<label class="field">${t("remind.days")}
              <select class="input" @change=${(e: Event) => this.save({ days: +(e.target as HTMLSelectElement).value })}>
                ${DAYS.map((n) => html`<option value=${n} .selected=${n === days}>${t("notice.days", { n })}</option>`)}
              </select></label>
            <button type="button" class="btn" ?disabled=${this.busy} @click=${this.test}>${t("remind.test")}</button>`
        : nothing}
    </section>`;
  }
}
