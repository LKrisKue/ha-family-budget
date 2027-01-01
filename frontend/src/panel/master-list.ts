import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { parseAmount } from "../lib/format.ts";
import { chainOf, contractsOf } from "../lib/payment.ts";
import { personColor } from "../lib/persons.ts";
import type { TextKey } from "../shared/i18n.ts";
import { icon, mdiPlus } from "../shared/icons.ts";
import type { ExpenseCategory, Master, PaymentMethod, Person } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import type { BudgetSheet } from "./sheet.ts";
import { ViewElement } from "./view-element.ts";

type Item = { id?: string; name: string; is_savings?: boolean; limit?: number | null; limitText?: string; via?: string | null; person_id?: string | null };

const TEXTS: Record<Master, { title: TextKey; new: TextKey; help?: TextKey }> = {
  people: { title: "count.people", new: "master.new_person" },
  expense_categories: { title: "master.expense_categories", new: "master.new_category", help: "master.savings_help" },
  income_categories: { title: "count.income_categories", new: "master.new_category" },
  payment_methods: { title: "payment.title", new: "payment.new", help: "payment.settings_help" },
};

/** A useful start: what it is called and what it is charged to */
const EXAMPLES: [string, string | null][] = [["Girokonto", null], ["American Express", "Girokonto"], ["PayPal (Amex)", "American Express"], ["PayPal (Girokonto)", "Girokonto"], ["Bar", null]];

/** People, categories or payment methods: a list, and a sheet to rename, create or delete */
export class MasterList extends ViewElement {
  @property() collection: Master = "people";
  @state() private open?: Item;
  @state() private deleting = false;
  @state() private target = "";
  @state() private busy = false;

  static styles = [
    base,
    css`
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      li + li { border-top: 1px solid var(--border); }
      .row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-2) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      .check { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; }
      .check input { width: 22px; height: 22px; accent-color: var(--accent); }
    `,
  ];

  private get items(): (Person | ExpenseCategory | PaymentMethod)[] {
    return [...(this.store.data![this.collection] as (Person | ExpenseCategory | PaymentMethod)[])].sort((a, b) => a.name.localeCompare(b.name));
  }

  /** Expenses and income entries that refer to the item */
  private usage(id: string): { expenses: number; income: number } {
    const d = this.store.data!;
    if (this.collection === "payment_methods") return { expenses: [...contractsOf(d), ...d.variable_expenses].filter((r) => r.payment_method_id === id).length, income: 0 };
    const field = this.collection === "people" ? "person_id" : "category_id";
    const count = (rows: { person_id: string; category_id: string }[]) => rows.filter((r) => r[field] === id).length;
    return {
      expenses: this.collection === "income_categories" ? 0 : count(d.monthly_expenses) + count(d.periodic_expenses) + count(d.variable_expenses),
      income: this.collection === "expense_categories" ? 0 : count(d.income),
    };
  }

  private edit(item: Item): void {
    this.open = { ...item, limitText: item.limit ? this.format.decimal(item.limit) : "" };
    this.deleting = false;
    this.target = "";
  }

  private close(): void {
    this.renderRoot.querySelector<BudgetSheet>("fb-sheet")?.close();
  }

  private async run(action: () => Promise<unknown>): Promise<void> {
    this.busy = true;
    const ok = await this.store.attempt(action);
    this.busy = false;
    if (ok) this.close();
  }

  /** One after the other, because each is charged to one before it */
  private addExamples = (): Promise<void> =>
    this.run(async () => {
      for (const [name, via] of EXAMPLES) {
        await this.store.saveMaster("payment_methods", { name, via: this.store.data!.payment_methods.find((m) => m.name === via)?.id ?? null });
      }
    });

  render() {
    const { t } = this;
    const texts = TEXTS[this.collection];
    return html`<section class="card">
      <div class="head"><h2>${t(texts.title)}</h2>
        <button type="button" class="btn btn--small" aria-label=${t(texts.new)} @click=${() => this.edit({ name: "", is_savings: false })}>${icon(mdiPlus)}${t("contract.new")}</button></div>
      <ul>${this.items.map((item) => {
        const { expenses, income } = this.usage(item.id);
        return html`<li><button type="button" class="row" @click=${() => this.edit(item)}>
          <span>${"color" in item ? html`<span class="person" style="--person:${personColor(item.color)}">${item.name}</span>` : item.name}
            ${"is_savings" in item && item.is_savings ? html`<span class="soft small">· ${t("master.savings")}</span>` : nothing}
            ${"limit" in item && item.limit ? html`<span class="soft small">· ${t("limit.limit", { amount: this.format.money(item.limit) })}</span>` : nothing}
            ${"via" in item && item.via ? html`<span class="soft small">· ${t("payment.via", { name: this.items.find((m) => m.id === item.via)?.name ?? "—" })}</span>` : nothing}</span>
          <span class="soft small num">${t("master.entries", { n: expenses + income })}</span>
        </button></li>`;
      })}</ul>
      ${this.collection === "payment_methods" && !this.items.length
        ? html`<div class="btn-row"><button type="button" class="btn" ?disabled=${this.busy} @click=${this.addExamples}>${t("payment.examples")}</button></div>
            <p class="soft small">${EXAMPLES.map(([name]) => name).join(", ")}</p>`
        : nothing}
      ${texts.help ? html`<p class="soft small">${t(texts.help)}</p>` : nothing}
      ${this.open ? html`<fb-sheet .heading=${this.deleting ? t("master.delete_title", { name: this.open.name }) : t(this.open.id ? "master.edit" : texts.new)}
          .closeLabel=${t("common.close")} @closed=${() => (this.open = undefined)}>
          ${this.deleting ? this.removal(this.open.id!) : this.form(this.open)}
        </fb-sheet>` : nothing}
    </section>`;
  }

  private form(item: Item) {
    const { t, store, collection } = this;
    const submit = (e: Event) => {
      e.preventDefault();
      const { id, name, is_savings, limitText } = item;
      void this.run(() => store.saveMaster(collection, { ...(id && { id }), name: name.trim(), ...(collection === "expense_categories" && { is_savings, limit: parseAmount(limitText ?? "") || null }), ...(collection === "payment_methods" && { via: item.via ?? null, person_id: item.person_id ?? null }) }));
    };
    const choose = (label: TextKey, key: "via" | "person_id", none: TextKey, options: { id: string; name: string }[]) => html`<label class="field">${t(label)}
      <select class="input" @change=${(e: Event) => (this.open = { ...item, [key]: (e.target as HTMLSelectElement).value || null })}>
        <option value="" .selected=${!item[key]}>${t(none)}</option>
        ${options.map((o) => html`<option value=${o.id} .selected=${o.id === item[key]}>${o.name}</option>`)}
      </select></label>`;
    const methods = store.data!.payment_methods;
    // What is still missing of the usual ones, for a new entry
    const ideas = collection === "payment_methods" && !item.id ? EXAMPLES.filter(([name]) => !methods.some((m) => m.name.toLowerCase() === name.toLowerCase())) : [];
    return html`<form @submit=${submit}>
      ${ideas.length
        ? html`<div class="btn-row">${ideas.map(
            ([name, via]) => html`<button type="button" class="chip" aria-pressed=${item.name === name}
              @click=${() => (this.open = { ...item, name, via: methods.find((m) => m.name === via)?.id ?? null })}>${name}</button>`
          )}</div>`
        : nothing}
      <label class="field">${t("master.name")}
        <input class="input" required maxlength="80" autocomplete="off" pattern=".*\\S.*" autofocus .value=${item.name}
          @input=${(e: Event) => (this.open = { ...item, name: (e.target as HTMLInputElement).value })} />
      </label>
      ${collection === "expense_categories"
        ? html`<label class="field">${t("limit.field")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${t("limit.none")} .value=${item.limitText ?? ""}
                @input=${(e: Event) => (this.open = { ...item, limitText: (e.target as HTMLInputElement).value })} /></label>
            <p class="soft small">${t("limit.help")}</p>
            <label class="check"><input type="checkbox" .checked=${!!item.is_savings}
              @change=${(e: Event) => (this.open = { ...item, is_savings: (e.target as HTMLInputElement).checked })} />${t("master.is_savings")}</label>`
        : nothing}
      ${collection === "payment_methods"
        ? html`${choose("payment.via_field", "via", "payment.direct", (this.items as PaymentMethod[]).filter((m) => !item.id || !chainOf(methods, m.id).includes(item.id)))}
            <p class="soft small">${t("payment.via_help")}</p>
            ${choose("payment.owner", "person_id", "field.none", store.data!.people)}`
        : nothing}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${t("common.save")}</button>
        ${item.id ? html`<button type="button" class="btn btn--quiet" @click=${() => (this.deleting = true)}>${t("master.delete")}</button>` : nothing}
      </div>
    </form>`;
  }

  private removal(id: string) {
    const { t, store, collection, target } = this;
    const { expenses, income } = this.usage(id);
    const others = this.items.filter((i) => i.id !== id);
    const method = collection === "payment_methods";
    if (collection !== "income_categories" && !method && !others.length) return html`<p>${t("master.last")}</p>`;
    if (collection === "people" && expenses) return html`<p>${t("master.person_in_use", { n: expenses })}</p>`;
    return html`
      ${expenses
        ? html`<label class="field">${t("master.move", { n: expenses })}
            <select class="input" @change=${(e: Event) => (this.target = (e.target as HTMLSelectElement).value)}>
              <option value="">${t(method ? "payment.none" : "master.choose")}</option>
              ${others.map((o) => html`<option value=${o.id} .selected=${o.id === target}>${o.name}</option>`)}
            </select></label>`
        : html`<p>${t(income ? "master.income_lost" : "master.unused", { n: income })}</p>`}
      <div class="btn-row">
        <button type="button" class="btn btn--danger" ?disabled=${this.busy || (expenses > 0 && !target && !method)}
          @click=${() => this.run(() => store.deleteMaster(collection, id, target || null, income > 0))}>${t("master.delete")}</button>
        <button type="button" class="btn" @click=${() => (this.deleting = false)}>${t("common.cancel")}</button>
      </div>`;
  }
}
