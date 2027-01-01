import { css, html, nothing, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { categoriesByUse, categoryProgress, methodsByUse, placesByUse } from "../lib/bookings.ts";
import { isoDay } from "../lib/dates.ts";
import { parseAmount } from "../lib/format.ts";
import { limitsIn } from "../lib/limits.ts";
import type { Kind, VariableExpense } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { limitRow, limitStyles } from "./limit-list.ts";
import { ViewElement } from "./view-element.ts";

const CHIPS = 8;
const PAYER_KEY = "family_budget.payer";

const METHOD_KEY = "family_budget.payment";

/** Person → what they paid with last, on this device */
const lastMethods = (): Record<string, string | null> => {
  try {
    return JSON.parse(localStorage.getItem(METHOD_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
};
const rememberMethod = (person: string, method: string | null): void => {
  try {
    localStorage.setItem(METHOD_KEY, JSON.stringify({ ...lastMethods(), [person]: method }));
  } catch {
    // Only a convenience
  }
};

const lastPayer = (): string | null => {
  try {
    return localStorage.getItem(PAYER_KEY);
  } catch {
    return null; // Blocked storage: the first person is preselected
  }
};
const rememberPayer = (id: string): void => {
  try {
    localStorage.setItem(PAYER_KEY, id);
  } catch {
    // Only a convenience
  }
};

type Draft = Omit<VariableExpense, "id" | "created_at" | "amount"> & { amount: string };

/** New booking or changes to one. Fires "done" when the sheet may close. */
export class BookingForm extends ViewElement {
  @property({ attribute: false }) entry?: VariableExpense;
  /** For the dashboard card: only what every booking needs, the rest folded away; never takes the focus */
  @property({ type: Boolean }) compact = false;
  @state() private draft!: Draft;
  @state() private busy = false;
  @query("#amount") private amountInput!: HTMLInputElement;

  static styles = [
    base,
    limitStyles,
    css`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      #amount { min-height: 60px; font-size: 1.75rem; font-weight: 600; }
      summary { width: fit-content; padding: var(--sp-1) 0; color: var(--ink-soft); font-weight: 600; cursor: pointer; }
      details .stack { padding-top: var(--sp-3); }
      .bar { position: relative; height: 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
      .bar i { display: block; height: 100%; background: var(--accent); }
      .bar i.over { background: var(--danger); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    const data = this.store.data!;
    const today = isoDay(new Date());
    const { month } = this.store;
    const payer = data.people.find((p) => p.id === lastPayer()) ?? data.people[0];
    this.draft = this.entry
      ? { ...this.entry, amount: this.format.decimal(this.entry.amount) }
      : {
          amount: "",
          // Another month on screen: book there, not into today's month.
          // The card may stay open for days, so there an empty date means "the day it is booked".
          date: this.compact ? "" : today.startsWith(month) ? today : `${month}-01`,
          category_id: categoriesByUse(data.expense_categories, data.variable_expenses)[0]?.id ?? "",
          person_id: payer.id,
          kind: "shared",
          place: null,
          note: null,
          payment_method_id: lastMethods()[payer.id] ?? null,
        };
  }

  firstUpdated(): void {
    if (!this.compact) this.amountInput.focus();
  }

  protected willUpdate(_: PropertyValues): void {
    // Person or category may be deleted while the form is open
    const { people, expense_categories: categories, payment_methods: methods } = this.store.data!;
    if (!people.some((p) => p.id === this.draft.person_id)) this.set({ person_id: people[0].id });
    if (!categories.some((c) => c.id === this.draft.category_id)) this.set({ category_id: categories[0]?.id ?? "" });
    if (this.draft.payment_method_id && !methods.some((m) => m.id === this.draft.payment_method_id)) this.set({ payment_method_id: null });
  }

  /** In a new booking the method follows the person */
  private setPayer(person_id: string): void {
    this.set({ person_id, ...(!this.entry && person_id !== this.draft.person_id && { payment_method_id: lastMethods()[person_id] ?? null }) });
  }

  private get date(): string {
    return this.draft.date || isoDay(new Date());
  }

  private set(change: Partial<Draft>): void {
    this.draft = { ...this.draft, ...change };
  }

  private async submit(more: boolean): Promise<void> {
    const { store, draft, format, t } = this;
    const amount = parseAmount(draft.amount);
    const date = this.compact ? this.date : draft.date;
    if (!amount || !date) {
      if (!amount) this.amountInput.focus();
      return;
    }
    this.busy = true;
    let saved: VariableExpense | undefined;
    const ok = await store.attempt(async () => {
      saved = await store.save("variable_expenses", { ...draft, date, amount });
    });
    this.busy = false;
    if (!ok) return;
    if (!this.entry) {
      rememberPayer(draft.person_id);
      if (store.data?.payment_methods.length) rememberMethod(draft.person_id, draft.payment_method_id ?? null);
      const category = store.data?.expense_categories.find((c) => c.id === draft.category_id)?.name ?? "";
      store.tell({
        text: t("booking.booked", { text: `${category} · ${format.money(amount)}` }),
        undo: () => store.discard("variable_expenses", saved!.id),
      });
    }
    // Show the month it was booked in, otherwise it seems to have vanished
    store.showMonth(date.slice(0, 7));
    if (this.compact) this.set({ amount: "", note: null, place: null, date: "" });
    else if (more) {
      this.set({ amount: "", note: null });
      await this.updateComplete;
      this.amountInput.focus();
    } else this.dispatchEvent(new CustomEvent("done"));
  }

  private progress() {
    const { draft, format, t } = this;
    if (this.entry) return nothing;
    const month = this.date.slice(0, 7);
    const limit = limitsIn(this.store.data!, month).find((s) => s.category.id === draft.category_id);
    if (limit) {
      const amount = parseAmount(draft.amount);
      // The card already lists the limits; there only the effect of the purchase is news
      if (this.compact && !amount) return nothing;
      const after = limit.left - amount;
      // What the purchase leaves, while it is being typed
      const note = amount
        ? html`<strong class="num ${after < -0.005 ? "limit__left--over" : ""}">${t(after < -0.005 ? "limit.after_over" : "limit.after", { amount: format.money(Math.abs(after)) })}</strong>`
        : nothing;
      return limitRow(limit, t, format, note);
    }
    const { spent, average } = categoryProgress(this.store.data!.variable_expenses, draft.category_id, month);
    if (!spent && !average) return nothing;
    const name = this.store.data!.expense_categories.find((c) => c.id === draft.category_id)?.name ?? "";
    return html`<div class="group small">
      <p class="total soft"><span>${t("booking.progress", { name, amount: format.money(spent), month: format.month(month) })}</span>
        ${average ? html`<span class="num">${t("booking.average", { amount: format.money(average) })}</span>` : nothing}</p>
      ${average ? html`<div class="bar"><i class=${spent > average ? "over" : ""} style="width:${Math.min(100, (spent / average) * 100)}%"></i></div>` : nothing}
    </div>`;
  }

  render() {
    const { t, draft } = this;
    const data = this.store.data!;
    const categories = categoriesByUse(data.expense_categories, data.variable_expenses);
    // The chosen one stays visible even if it is rarely used
    const quick = categories.filter((c, i) => i < CHIPS || c.id === draft.category_id);
    const places = placesByUse(data.variable_expenses);
    // Somebody else's card is not offered
    const methods = methodsByUse(data.payment_methods, data.variable_expenses).filter((m) => !m.person_id || m.person_id === draft.person_id || m.id === draft.payment_method_id);
    const chip = (label: string, pressed: boolean, pick: () => void) =>
      html`<button type="button" class="chip" aria-pressed=${pressed ? "true" : "false"} @click=${pick}>${label}</button>`;
    const value = (e: Event) => (e.target as HTMLInputElement | HTMLSelectElement).value;
    const details = html`<div class="group" role="group" aria-labelledby="l-kind">
        <span class="label" id="l-kind">${t("field.kind")}</span>
        <div class="chips">${(["shared", "own"] as Kind[]).map((k) => chip(t(`kind.${k}`), k === draft.kind, () => this.set({ kind: k })))}</div>
      </div>
      <div class="group" role="group" aria-labelledby="l-place">
        <span class="label" id="l-place">${t("field.place")}</span>
        ${places.length
          ? html`<div class="chips">${places.slice(0, CHIPS).map((p) => chip(p, p === draft.place, () => this.set({ place: p === draft.place ? null : p })))}</div>`
          : nothing}
        <input class="input" maxlength="200" list="places" autocomplete="off" aria-labelledby="l-place" placeholder=${t("field.place_example")}
          .value=${draft.place ?? ""} @input=${(e: Event) => this.set({ place: value(e) })} />
        <datalist id="places">${places.map((p) => html`<option value=${p}></option>`)}</datalist>
      </div>
      <div class="fields">
        <label class="field">${t("field.date")}
          <input class="input" type="date" required .value=${this.compact ? this.date : draft.date} @input=${(e: Event) => this.set({ date: value(e) })} />
        </label>
        <label class="field">${t("field.note")}
          <input class="input" maxlength="200" autocomplete="off" .value=${draft.note ?? ""} @input=${(e: Event) => this.set({ note: value(e) })} />
        </label>
      </div>`;
    return html`<form @submit=${(e: Event) => (e.preventDefault(), void this.submit(false))}>
      <label class="field">${t("field.amount")}
        <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${this.format.decimal(0)}
          .value=${draft.amount} @input=${(e: Event) => this.set({ amount: value(e) })} />
      </label>
      <div class="group" role="group" aria-labelledby="l-category">
        <span class="label" id="l-category">${t("field.category")}</span>
        <div class="chips">${quick.map((c) => chip(c.name, c.id === draft.category_id, () => this.set({ category_id: c.id })))}</div>
        ${categories.length > CHIPS
          ? html`<select class="input" aria-label=${t("field.category")} @change=${(e: Event) => this.set({ category_id: value(e) })}>
              ${[...categories].sort((a, b) => a.name.localeCompare(b.name)).map(
                (c) => html`<option value=${c.id} .selected=${c.id === draft.category_id}>${c.name}</option>`
              )}
            </select>`
          : nothing}
      </div>
      ${this.progress()}
      <div class="group" role="group" aria-labelledby="l-payer">
        <span class="label" id="l-payer">${t("field.payer")}</span>
        <div class="chips">${data.people.map((p) => chip(p.name, p.id === draft.person_id, () => this.setPayer(p.id)))}</div>
      </div>
      ${methods.length
        ? html`<div class="group" role="group" aria-labelledby="l-method">
            <span class="label" id="l-method">${t("payment.field")}</span>
            <div class="chips">${methods.map((m) => chip(m.name, m.id === draft.payment_method_id, () => this.set({ payment_method_id: m.id === draft.payment_method_id ? null : m.id })))}</div>
          </div>`
        : nothing}
      ${this.compact ? html`<details><summary>${t("booking.more")}</summary><div class="stack">${details}</div></details>` : details}
      <div class="btn-row">
        <button class="btn btn--primary" ?disabled=${this.busy}>${t(this.entry ? "common.save" : "booking.book")}</button>
        ${this.entry || this.compact ? nothing : html`<button type="button" class="btn" ?disabled=${this.busy} @click=${() => this.submit(true)}>${t("booking.book_more")}</button>`}
      </div>
    </form>`;
  }
}
