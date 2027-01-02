import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import { repeat } from "lit/directives/repeat.js";
import { byNewest } from "../lib/bookings.ts";
import { toDate } from "../lib/dates.ts";
import { specialsIn } from "../lib/calculations.ts";
import { accountsIn, averageIn, bookingsIn, chainOf, contractsOf, type Account, type AccountItem, type Expense, type ExpenseKind } from "../lib/payment.ts";
import { personColor } from "../lib/persons.ts";
import type { TextKey } from "../shared/i18n.ts";
import type { Notice } from "../shared/store.ts";
import { base } from "../styles/base.ts";
import { intervalKey } from "./contract-form.ts";
import type { BudgetSheet } from "./sheet.ts";
import { ViewElement } from "./view-element.ts";

/** Choice that takes the method away */
const NONE = "-";

/** What was spent from which account, and a way to assign many expenses at once. Fires "contract" or "booking" to open one. */
export class AccountsView extends ViewElement {
  /** Only contracts or only purchases */
  @state() private only?: ExpenseKind;
  /** Unfolded groups. Kept here, because the filter and the month change which groups there are. */
  private unfolded = new Set<string>();
  /** Assigning */
  @state() private open = false;
  /** … the purchases of the month instead of the contracts */
  @state() private bookings = false;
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
      .account { gap: 0; padding: var(--sp-4); }
      .head { display: flex; justify-content: space-between; align-items: baseline; gap: var(--sp-3); padding-bottom: var(--sp-2); font-size: var(--fs-large); }
      .head h2 { min-width: 0; overflow-wrap: anywhere; }
      details { border-top: 1px solid var(--border); }
      summary { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); min-height: 48px; cursor: pointer; list-style: none; }
      summary::-webkit-details-marker { display: none; }
      .name::before { content: ""; display: inline-block; width: 7px; height: 7px; margin: 0 var(--sp-3) 2px 2px; border: solid var(--ink-soft); border-width: 0 2px 2px 0; transform: rotate(-45deg); }
      details[open] .name::before { transform: rotate(45deg); }
      .inside { padding: 0 0 var(--sp-3) 21px; }
      .part { display: flex; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-2); font-weight: 600; }
      .item { display: flex; justify-content: space-between; gap: var(--sp-3); width: 100%; min-height: 44px; align-items: center; padding: var(--sp-1) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      .item > :first-child { min-width: 0; overflow-wrap: anywhere; }
      .missing { display: flex; flex-direction: row; align-items: center; justify-content: space-between; gap: var(--sp-3); padding: var(--sp-3) var(--sp-4); }
      .sums { display: grid; gap: var(--sp-2); padding: 0 var(--sp-4); }
      .line { display: flex; justify-content: space-between; gap: var(--sp-3); }
      li + li .check { border-top: 1px solid var(--border); }
      .check { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 var(--sp-3); align-items: center; min-height: 48px; padding: var(--sp-2) 0; cursor: pointer; }
      .check input { width: 22px; height: 22px; margin: 0; accent-color: var(--accent); }
      .check .soft { grid-column: 2; }
      .done { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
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

  // ─── Accounts ────────────────────────────────────────────────────────────

  private item({ entry: r, amount, through }: AccountItem) {
    const { t, format, store } = this;
    const contract = "description" in r;
    const notes = [
      contract ? ("interval_months" in r ? t(intervalKey(r.interval_months), { n: r.interval_months }) : "") : format.day(toDate(r.date)),
      contract && specialsIn(r, store.month) ? t("special.included") : "",
      through ? t("payment.via", { name: through.name }) : "",
    ];
    return html`<li><button type="button" class="item" @click=${() => this.show(r)}>
      <span>${this.nameOf(r)} <span class="soft small">${notes.filter(Boolean).join(" · ")}</span></span><span class="num">${format.money(amount)}</span>
    </button></li>`;
  }

  /** Contracts and purchases apart, if there are both */
  private items(items: AccountItem[]) {
    const { t, format } = this;
    const fixed = items.filter((i) => "description" in i.entry);
    const variable = items.filter((i) => !("description" in i.entry));
    const part = (key: TextKey, list: AccountItem[]) => html`<p class="part soft small"><span>${t(key)}</span><span class="num">${format.money(list.reduce((a, i) => a + i.amount, 0))}</span></p>
      <ul>${list.map((i) => this.item(i))}</ul>`;
    return fixed.length && variable.length
      ? html`${part("expenses.fixed", fixed)}${part("expenses.variable", variable)}`
      : html`<ul>${items.map((i) => this.item(i))}</ul>`;
  }

  private remember(key: string, open: boolean): void {
    if (open) this.unfolded.add(key);
    else this.unfolded.delete(key);
  }

  private account(a: Account) {
    const { t, format } = this;
    const owner = this.store.data!.people.find((p) => p.id === a.method.person_id);
    return html`<section class="card account">
      <div class="head"><h2>${a.method.name}${owner ? html` <span class="person soft small" style="--person:${personColor(owner.color)}">${owner.name}</span>` : nothing}</h2>
        <strong class="num">${format.money(a.total)}</strong></div>
      ${repeat(
        a.groups,
        (g) => g.method?.id ?? "",
        (g) => html`<details .open=${live(this.unfolded.has(`${a.method.id}/${g.method?.id ?? ""}`))} @toggle=${(e: Event) => this.remember(`${a.method.id}/${g.method?.id ?? ""}`, (e.target as HTMLDetailsElement).open)}>
          <summary><span class="name">${g.method?.name ?? t(a.groups.length > 1 ? "accounts.direct" : "accounts.show")} <span class="soft small">${g.items.length === 1 ? t("payment.contract") : t("payment.contracts", { n: g.items.length })}</span></span>
            <span class="num">${a.groups.length > 1 || g.method ? format.money(g.total) : ""}</span></summary>
          <div class="inside">${this.items(g.items)}</div>
        </details>`
      )}
    </section>`;
  }

  private nameOf(r: Expense): string {
    if ("description" in r) return r.description;
    const category = this.store.data!.expense_categories.find((c) => c.id === r.category_id)?.name ?? "—";
    return r.place ? `${category}, ${r.place}` : category;
  }

  private show(entry: Expense): void {
    this.dispatchEvent(new CustomEvent("description" in entry ? "contract" : "booking", { detail: entry }));
  }

  // ─── Assigning ───────────────────────────────────────────────────────────

  private startAssigning = (): void => {
    this.picked = new Set();
    this.target = "";
    this.person = "";
    this.bookings = this.only === "variable" || (this.only !== "fixed" && !this.assignable(true, "", false).length && this.assignable(true, "", true).length > 0);
    this.onlyOpen = this.assignable(true).length > 0;
    this.last = undefined;
    this.open = true;
  };

  private chooseKind(bookings: boolean): void {
    this.bookings = bookings;
    this.picked = new Set();
  }

  /** Ended contracts are left alone; they can still be opened one by one */
  private assignable(onlyOpen: boolean, person = this.person, bookings = this.bookings): Expense[] {
    const { data, month } = this.store;
    const rows = bookings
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
    if (this.assignable(true, "", !this.bookings).length) return this.chooseKind(!this.bookings);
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
      ${bookingsIn(store.data!, store.month).length
        ? html`<div class="segments" role="group" aria-label=${t("expenses.segments")}>${[false, true].map(
            (b) => html`<button type="button" aria-pressed=${b === this.bookings ? "true" : "false"} @click=${() => this.chooseKind(b)}>${t(b ? "expenses.variable" : "expenses.fixed")}</button>`
          )}</div>`
        : nothing}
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
    const { t, store, format } = this;
    const data = store.data!;
    if (!data.payment_methods.length) return html`<section class="card"><p>${t("payment.start")}</p></section>`;
    const { accounts, assigned, unassigned } = accountsIn(data, store.month, this.only);
    const missing = (this.only === "variable" ? 0 : this.assignable(true, "", false).length) + (this.only === "fixed" ? 0 : this.assignable(true, "", true).length);
    const kinds: [ExpenseKind | undefined, TextKey][] = [[undefined, "accounts.all"], ["fixed", "accounts.only_fixed"], ["variable", "accounts.only_variable"]];
    const month = format.month(store.month);
    return html`<div class="stack">
      ${data.household.variable_enabled
        ? html`<div class="chips" role="group" aria-label=${t("expenses.segments")}>${kinds.map(
            ([kind, label]) => html`<button type="button" class="chip" aria-pressed=${kind === this.only ? "true" : "false"} @click=${() => (this.only = kind)}>${t(label)}</button>`
          )}</div>`
        : nothing}
      ${missing
        ? html`<section class="card missing"><span>${missing === 1 ? t("accounts.missing_one") : t("accounts.missing", { n: missing })}</span>
            <button type="button" class="btn btn--small" @click=${this.startAssigning}>${t("accounts.assign")}</button></section>`
        : nothing}
      ${repeat(accounts, (a) => a.method.id, (a) => this.account(a))}
      ${accounts.length
        ? html`<div class="sums">
            <p class="total"><span>${t("accounts.assigned", { month })}</span><span class="num">${format.money(assigned)}</span></p>
            ${Math.abs(unassigned) > 0.005
              ? html`<p class="line soft"><span>${t("payment.none")}</span><span class="num">${format.money(unassigned)}</span></p>
                  <p class="total"><span>${t("table.expenses")}</span><span class="num">${format.money(assigned + unassigned)}</span></p>`
              : nothing}
            ${data.household.mode === "accrual" && accounts.some((a) => a.groups.some((g) => g.items.some((i) => "interval_months" in i.entry))) ? html`<p class="soft small">${t("accounts.periodic")}</p>` : nothing}
          </div>`
        : missing
          ? nothing
          : html`<section class="card"><p class="soft">${t("accounts.empty", { month })}</p></section>`}
      ${missing ? nothing : html`<button type="button" class="btn btn--quiet" @click=${this.startAssigning}>${t("payment.assign")}</button>`}
    </div>
    ${this.open
      ? html`<fb-sheet .heading=${t("payment.assign")} .closeLabel=${t("common.close")} @closed=${() => (this.open = false)}>${this.assigning()}</fb-sheet>`
      : nothing}`;
  }
}
