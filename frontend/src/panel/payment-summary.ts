import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { byNewest } from "../lib/bookings.ts";
import { toDate } from "../lib/dates.ts";
import { averageIn, bookingsIn, chainOf, chargedIn, contractsOf, paymentSums, type PaymentSum } from "../lib/payment.ts";
import { personColor } from "../lib/persons.ts";
import type { Notice } from "../shared/store.ts";
import type { Contract, VariableExpense } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import type { BudgetSheet } from "./sheet.ts";
import { ViewElement } from "./view-element.ts";

/** id of the expenses without a method */
const NONE = "-";

/** How much runs over which account or card, and a way to assign many expenses at once. Fires "contract" or "booking" to open one. */
export class PaymentSummary extends ViewElement {
  /** Assign the purchases of the month instead of the contracts */
  @property({ type: Boolean }) bookings = false;
  /** "assign", or the id of the method on show */
  @state() private open?: string;
  @state() private target = "";
  @state() private picked = new Set<string>();
  @state() private onlyOpen = true;
  /** Only expenses of this person */
  @state() private person = "";
  @state() private busy = false;
  /** The last assignment. Shown in the sheet, because that covers the notice at the bottom. */
  @state() private last?: Notice;

  static styles = [
    base,
    css`
      :host { display: block; }
      summary { padding: var(--sp-3) 0; font-weight: 600; cursor: pointer; }
      .methods { padding: 0 var(--sp-4) var(--sp-4); gap: 0; }
      li + li { border-top: 1px solid var(--border); }
      .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px var(--sp-3); width: 100%; min-height: 48px; padding: var(--sp-3) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      .row strong { overflow-wrap: anywhere; }
      .row > :nth-child(even) { text-align: right; }
      .check { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 var(--sp-3); align-items: center; min-height: 48px; padding: var(--sp-2) 0; cursor: pointer; }
      .check input { width: 22px; height: 22px; margin: 0; accent-color: var(--accent); }
      .check .soft { grid-column: 2; }
      .done { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .foot { padding-top: var(--sp-3); }
      .assign { position: sticky; bottom: 0; padding: var(--sp-3) 0; background: var(--surface); }
    `,
  ];

  private close = (): void => this.renderRoot.querySelector<BudgetSheet>("fb-sheet")?.close();

  private get methods() {
    return [...this.store.data!.payment_methods].sort((a, b) => a.name.localeCompare(b.name));
  }

  private name(id: string | null | undefined): string {
    return this.methods.find((m) => m.id === id)?.name ?? this.t("payment.none");
  }

  // ─── Sums ────────────────────────────────────────────────────────────────

  private sumRow(s: PaymentSum) {
    const { t, format } = this;
    const owner = this.store.data!.people.find((p) => p.id === s.method?.person_id);
    return html`<li><button type="button" class="row" @click=${() => (this.open = s.method?.id ?? NONE)}>
      <strong>${s.method?.name ?? t("payment.none")}</strong><strong class="num">${format.money(s.charged)}</strong>
      <span class="soft small">${owner ? html`<span class="person" style="--person:${personColor(owner.color)}">${owner.name}</span> · ` : nothing}${s.method?.via ? `${t("payment.via", { name: this.name(s.method.via) })} · ` : ""}${s.contracts.length + s.bookings.length === 1 ? t("payment.contract") : t("payment.contracts", { n: s.contracts.length + s.bookings.length })}</span>
      <span class="soft small num">${s.average ? t("payment.average", { amount: format.money(s.average) }) : ""}</span>
    </button></li>`;
  }

  private detail(s: PaymentSum | undefined) {
    const { t, format, store } = this;
    if (!s || !(s.contracts.length || s.bookings.length)) return html`<p class="soft">${t("payment.empty")}</p>`;
    const rows = [...s.contracts].sort((a, b) => averageIn(b, store.month) - averageIn(a, store.month));
    const through = (r: Contract | VariableExpense) => (r.payment_method_id && r.payment_method_id !== s.method?.id ? t("payment.through", { name: this.name(r.payment_method_id) }) : "");
    return html`<ul>${rows.map(
      (r) => html`<li><button type="button" class="row" @click=${() => this.show(r)}>
          <strong>${r.description}</strong><strong class="num">${format.money(chargedIn(r, store.month))}</strong>
          <span class="soft small">${through(r)}</span>
          <span class="soft small num">${t("payment.average", { amount: format.money(averageIn(r, store.month)) })}</span>
        </button></li>`
    )}${[...s.bookings].sort(byNewest).map(
      (r) => html`<li><button type="button" class="row" @click=${() => this.show(r)}>
          <strong>${this.nameOf(r)}</strong><strong class="num">${format.money(r.amount)}</strong>
          <span class="soft small">${[format.day(toDate(r.date)), through(r)].filter(Boolean).join(" · ")}</span><span></span>
        </button></li>`
    )}</ul>`;
  }

  private nameOf(r: Contract | VariableExpense): string {
    if ("description" in r) return r.description;
    const category = this.store.data!.expense_categories.find((c) => c.id === r.category_id)?.name ?? "—";
    return r.place ? `${category}, ${r.place}` : category;
  }

  private show(entry: Contract | VariableExpense): void {
    this.open = undefined;
    this.dispatchEvent(new CustomEvent("description" in entry ? "contract" : "booking", { detail: entry }));
  }

  // ─── Assigning ───────────────────────────────────────────────────────────

  private startAssigning(): void {
    this.picked = new Set();
    this.target = "";
    this.person = "";
    this.onlyOpen = this.assignable(true).length > 0;
    this.last = undefined;
    this.open = "assign";
  }

  /** Ended contracts are left alone; they can still be opened one by one */
  private assignable(onlyOpen: boolean, person = this.person): (Contract | VariableExpense)[] {
    const { data, month } = this.store;
    const rows = this.bookings
      ? bookingsIn(data!, month).sort(byNewest)
      : contractsOf(data!)
          .filter((r) => !r.valid_until || r.valid_until.slice(0, 7) >= month)
          .sort((a, b) => a.description.localeCompare(b.description));
    return rows.filter((r) => (!person || r.person_id === person) && (!onlyOpen || !chainOf(data!.payment_methods, r.payment_method_id).length));
  }

  private assign = async (): Promise<void> => {
    const { store, target, t } = this;
    const rows = this.assignable(this.onlyOpen).filter((r) => this.picked.has(r.id));
    const before = new Map<string | null, string[]>();
    for (const r of rows) before.set(r.payment_method_id ?? null, [...(before.get(r.payment_method_id ?? null) ?? []), r.id]);
    this.busy = true;
    const done: Notice = {
      text: t("payment.assigned", { n: rows.length, name: target === NONE ? t("payment.none") : this.name(target) }),
      undo: () => Promise.all([...before].map(([method, ids]) => store.assignPayment(ids, method))),
    };
    const ok = await store.attempt(() => store.assignPayment(rows.map((r) => r.id), target === NONE ? null : target));
    this.busy = false;
    if (!ok) return;
    // Ready for the next method; closed when nothing is left
    this.last = done;
    this.picked = new Set();
    this.target = "";
    if (this.assignable(true, "").length) return;
    this.close();
    store.tell(done);
  };

  private takeBack = async (undo: () => Promise<unknown>): Promise<void> => {
    if (await this.store.attempt(undo)) this.last = undefined;
  };

  /** A second tap shows everybody again. What is no longer listed is not assigned either. */
  private choosePerson(id: string): void {
    this.person = this.person === id ? "" : id;
    this.picked = new Set();
  }

  private assigning() {
    const { t, format, target, store } = this;
    const rows = this.assignable(this.onlyOpen);
    const chosen = rows.filter((r) => this.picked.has(r.id)).length;
    const all = rows.length > 0 && chosen === rows.length;
    const { last } = this;
    const people = store.data!.people;
    return html`
      ${last?.undo ? html`<p class="done" role="status"><span>${last.text}</span><button type="button" class="btn btn--small" @click=${() => this.takeBack(last.undo!)}>${t("common.undo")}</button></p>` : nothing}
      <label class="field">${t("payment.field")}
        <select class="input" @change=${(e: Event) => (this.target = (e.target as HTMLSelectElement).value)}>
          <option value="" .selected=${!target}>${t("master.choose")}</option>
          ${this.methods.map((m) => html`<option value=${m.id} .selected=${m.id === target}>${m.name}</option>`)}
          <option value=${NONE} .selected=${target === NONE}>${t("payment.none")}</option>
        </select></label>
      <div class="btn-row">
        ${people.length > 1
          ? people.map((p) => html`<button type="button" class="chip" aria-pressed=${this.person === p.id} @click=${() => this.choosePerson(p.id)}>${p.name}</button>`)
          : nothing}
        <button type="button" class="chip" aria-pressed=${this.onlyOpen} @click=${() => (this.onlyOpen = !this.onlyOpen)}>${t("payment.only_open")}</button>
        ${rows.length ? html`<button type="button" class="chip" @click=${() => (this.picked = new Set(all ? [] : rows.map((r) => r.id)))}>${t(all ? "payment.pick_none" : "payment.pick_all")}</button>` : nothing}
      </div>
      ${rows.length
        ? html`<ul>${rows.map(
            (r) => html`<li><label class="check"><input type="checkbox" .checked=${this.picked.has(r.id)}
                @change=${(e: Event) => {
                  const next = new Set(this.picked);
                  if ((e.target as HTMLInputElement).checked) next.add(r.id);
                  else next.delete(r.id);
                  this.picked = next;
                }} />
              <span>${this.nameOf(r)}</span><span class="num">${format.money("description" in r ? averageIn(r, store.month) : r.amount)}</span>
              <span class="soft small">${[people.find((p) => p.id === r.person_id)?.name, "description" in r ? "" : format.day(toDate(r.date)), r.payment_method_id ? this.name(r.payment_method_id) : ""].filter(Boolean).join(" · ")}</span></label></li>`
          )}</ul>`
        : html`<p class="soft">${t(this.bookings ? "payment.all_booked" : "payment.all_done")}</p>`}
      <div class="assign"><button type="button" class="btn btn--primary" ?disabled=${this.busy || !target || !chosen} @click=${this.assign}>${t("payment.assign_n", { n: chosen })}</button></div>`;
  }

  // ─── Together ────────────────────────────────────────────────────────────

  render() {
    const { t, open, store, format } = this;
    const data = store.data!;
    if (!contractsOf(data).length && !data.variable_expenses.length) return nothing;
    const sums = data.payment_methods.length ? paymentSums(data, store.month) : [];
    const missing = sums.find((s) => !s.method)?.[this.bookings ? "bookings" : "contracts"].length ?? 0;
    const shown = sums.find((s) => (s.method?.id ?? NONE) === open);
    return html`<details class="card methods">
        <summary>${t("payment.title")}${missing ? html` <span class="soft small">· ${t("payment.missing", { n: missing })}</span>` : nothing}</summary>
        ${sums.length
          ? html`<p class="soft small">${t("payment.help", { month: format.month(store.month) })}</p>
              <ul>${sums.map((s) => this.sumRow(s))}</ul>
              <div class="foot"><button type="button" class="btn" @click=${() => this.startAssigning()}>${t("payment.assign")}</button></div>`
          : html`<p class="soft">${t("payment.start")}</p>`}
      </details>
      ${open
        ? html`<fb-sheet .heading=${open === "assign" ? t("payment.assign") : open === NONE ? t("payment.none") : this.name(open)} .closeLabel=${t("common.close")} @closed=${() => (this.open = undefined)}>
            ${open === "assign" ? this.assigning() : this.detail(shown)}</fb-sheet>`
        : nothing}`;
  }
}
