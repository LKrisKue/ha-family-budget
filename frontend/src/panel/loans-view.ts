import { css, html, nothing } from "lit";
import { query, state } from "lit/decorators.js";
import { isoDay, monthOf, shiftMonth, toDate } from "../lib/dates.ts";
import { parseAmount } from "../lib/format.ts";
import { addMovements, courseOf, lastYear, loansOf, netChange, totalCourse, type LoanContract, type LoanCourse, type Movement } from "../lib/loans.ts";
import { personColor } from "../lib/persons.ts";
import { asEntered, costIn } from "../lib/cost.ts";
import { amountIn } from "../lib/prices.ts";
import { icon, mdiDelete, mdiPlus } from "../shared/icons.ts";
import { newId } from "../shared/id.ts";
import type { LoanBooking, LoanBookingType } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import type { BudgetSheet } from "./sheet.ts";
import { ViewElement } from "./view-element.ts";

/** Further ahead a chart says little */
const CHART_AHEAD = 120;

type Open = { sheet: "new" } | { sheet: "edit" | "detail" | "stop"; id: string };

export class LoansView extends ViewElement {
  @state() private open?: Open;
  /** Kind of booking that is being entered in the detail sheet */
  @state() private adding?: LoanBookingType;
  @state() private amount = "";
  @state() private date = "";
  @state() private note = "";
  @state() private busy = false;
  @query("#loan-amount") private amountInput?: HTMLInputElement;

  static styles = [
    base,
    css`
      :host { display: block; }
      .hero { font-size: 2.25rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
      .up { color: var(--danger); font-weight: 600; }
      .down { color: var(--success-color, #2e7d32); font-weight: 600; }
      .facts { display: grid; grid-template-columns: 1fr auto; gap: var(--sp-1) var(--sp-4); }
      .facts dd { text-align: right; }
      .facts .sum { padding-top: var(--sp-1); border-top: 1px solid var(--border); font-weight: 600; }
      .loans { padding: 0 var(--sp-4); gap: 0; }
      .loans li + li { border-top: 1px solid var(--border); }
      .loan { display: grid; gap: 2px; width: 100%; padding: var(--sp-4) 0; border: 0; background: none; text-align: left; cursor: pointer; }
      .line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--sp-3); }
      .line strong:first-child { overflow-wrap: anywhere; }
      .meta { display: flex; flex-wrap: wrap; gap: 0 var(--sp-3); }
      .bookings li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      .bookings li + li { border-top: 1px solid var(--border); }
      form { display: flex; flex-direction: column; gap: var(--sp-4); padding: var(--sp-4); border: 1px solid var(--accent); border-radius: var(--r-field); }
      .add { align-self: flex-start; }
    `,
  ];

  private closeSheet = (): void => this.renderRoot.querySelector<BudgetSheet>("fb-sheet")?.close();

  private show(open: Open): void {
    this.open = open;
    this.adding = undefined;
  }

  // ─── Words for a course ──────────────────────────────────────────────────

  /** "In the last 12 months", or since the recording began if that is shorter */
  private since(contracts: LoanContract[], today: Date): string {
    const start = shiftMonth(monthOf(today), -11);
    const first = contracts.map((r) => r.loan.balance_date).reduce((a, b) => (a < b ? a : b));
    return first.slice(0, 7) < start ? this.t("loan.last_year") : this.t("loan.since", { date: this.format.day(toDate(first)) });
  }

  private outlook(r: LoanContract, c: LoanCourse) {
    const { t, format } = this;
    if (c.balance < 0.005 && c.paidOff) return html`<span class="down">${t("loan.done")}</span>`;
    if (c.endless) return html`<span class="up">${t("loan.endless")}</span>`;
    if (c.paidOff) {
      const month = format.month(c.paidOff);
      if (r.loan.type === "credit_line") return html`<span>${t("loan.paid_off_line", { month })}</span>`;
      return html`<span>${t("loan.paid_off", { month })}${c.finalPayment ? `, ${t("loan.final_payment", { amount: format.money(c.finalPayment) })}` : ""}</span>`;
    }
    return html`<span class="up">${t("loan.residual", { amount: format.money(c.residual), month: format.month(c.months.at(-1)!.key) })}</span>`;
  }

  private direction(m: Movement) {
    const { t, format } = this;
    const net = netChange(m);
    if (Math.abs(net) < 0.005) return html`<span class="soft">${t("loan.unchanged")}</span>`;
    return html`<span class=${net > 0 ? "up" : "down"}>${net > 0 ? "▲" : "▼"} ${t(net > 0 ? "loan.rose" : "loan.fell", { amount: format.money(Math.abs(net)) })}</span>`;
  }

  private facts(m: Movement) {
    const { t, format } = this;
    const row = (label: string, value: number) => (Math.abs(value) < 0.005 ? nothing : html`<dt>${label}</dt><dd class="num">${format.money(value)}</dd>`);
    return html`<dl class="facts">
      ${row(t("loan.repaid"), -m.repaid)}${row(t("loan.drawn"), m.drawn)}${row(t("loan.opened"), m.opened)}${row(t("loan.adjusted"), m.adjusted)}
      <dt class="sum">${t("loan.change")}</dt><dd class="sum num">${format.money(netChange(m))}</dd>
      ${row(t("loan.interest_paid"), m.interest)}
    </dl>`;
  }

  /** Repaying a credit line with one hand and drawing with the other */
  private drawnAgain(r: LoanContract, m: Movement) {
    if (r.loan.type !== "credit_line" || m.drawn < 0.005) return nothing;
    const { t, format } = this;
    const all = m.drawn >= m.repaid;
    return html`<span class=${all ? "up" : ""}>${t(all ? "loan.drawn_all" : "loan.drawn_part", { drawn: format.money(m.drawn), repaid: format.money(m.repaid) })}</span>`;
  }

  // ─── Lists ───────────────────────────────────────────────────────────────

  private summary(contracts: LoanContract[], courses: LoanCourse[], today: Date) {
    const { t, format } = this;
    const movement = addMovements(courses.map((c) => lastYear(c, today)));
    return html`<section class="card">
      <h2>${t("loan.total")}</h2>
      <div><p class="hero num">${format.money(courses.reduce((a, c) => a + c.balance, 0))}</p><p>${this.direction(movement)} <span class="soft">${this.since(contracts, today)}</span></p></div>
      <fb-debt-chart .months=${totalCourse(contracts, courses, today, CHART_AHEAD)} .t=${t} .format=${format}></fb-debt-chart>
      ${this.facts(movement)}
    </section>`;
  }

  private row(r: LoanContract, c: LoanCourse, today: Date) {
    const { t, format } = this;
    const person = this.store.data!.people.find((p) => p.id === r.person_id);
    const movement = lastYear(c, today);
    return html`<li><button type="button" class="loan" @click=${() => this.show({ sheet: "detail", id: r.id })}>
      <span class="line"><strong>${r.description}</strong><strong class="num">${format.money(c.balance)}</strong></span>
      <span class="meta soft small">
        <span class="person" style="--person:${personColor(person?.color ?? 0)}">${person?.name ?? "—"}</span>
        <span>${t(`loan.${r.loan.type}`)}</span><span>${format.plain(amountIn(r.loan.interest, monthOf(today)))} %</span>
        <span>${t("loan.instalment", { amount: format.money(costIn(r, monthOf(today))) })}</span>
        ${r.loan.limit ? html`<span>${t("loan.available", { amount: format.money(Math.max(0, r.loan.limit - c.balance)) })}</span>` : nothing}
      </span>
      <span class="line small">${this.outlook(r, c)}</span>
      ${r.loan.type === "credit_line" ? html`<span class="line small">${this.drawnAgain(r, movement)}</span>` : nothing}
    </button></li>`;
  }

  // ─── Detail ──────────────────────────────────────────────────────────────

  private startAdding(type: LoanBookingType): void {
    this.adding = type;
    this.amount = "";
    this.note = "";
    this.date = isoDay(new Date());
    void this.updateComplete.then(() => this.amountInput?.focus());
  }

  private saveBookings(id: string, change: (list: LoanBooking[]) => LoanBooking[]): Promise<unknown> {
    const { loan } = loansOf(this.store.data!).find((r) => r.id === id)!;
    return this.store.patchContract("monthly_expenses", id, { loan: { ...loan, bookings: change(loan.bookings) } });
  }

  private add = async (e: Event, r: LoanContract): Promise<void> => {
    e.preventDefault();
    const amount = parseAmount(this.amount);
    // A balance of 0 is a fact, a draw of 0 is a slip
    if (!/\d/.test(this.amount) || (!amount && this.adding !== "balance")) return this.amountInput?.focus();
    const entry: LoanBooking = { id: newId(), type: this.adding!, date: this.date, amount, note: this.note.trim() || null };
    this.busy = true;
    const ok = await this.store.attempt(() => this.saveBookings(r.id, (list) => [...list, entry]), {
      text: this.t("booking.booked", { text: `${this.t(`loan.${entry.type}`)} · ${this.format.money(amount)}` }),
      undo: () => this.saveBookings(r.id, (list) => list.filter((b) => b.id !== entry.id)),
    });
    this.busy = false;
    if (ok) this.adding = undefined;
  };

  private drop(r: LoanContract, entry: LoanBooking): void {
    void this.store.attempt(() => this.saveBookings(r.id, (list) => list.filter((b) => b.id !== entry.id)), {
      text: this.t("booking.deleted", { text: `${this.t(`loan.${entry.type}`)} · ${this.format.money(entry.amount)}` }),
      undo: () => this.saveBookings(r.id, (list) => [...list, entry]),
    });
  }

  /** The two debits of the next payment day */
  private nextPayment(r: LoanContract, c: LoanCourse) {
    const next = r.loan.repayment && [...c.payments].find(([, p]) => p.ahead);
    if (!next) return nothing;
    const [key, { total, interest }] = next;
    const { t, format } = this;
    return html`<div class="group"><h3>${t("loan.next_payment", { month: format.month(key) })}</h3><dl class="facts">
      <dt>${t("loan.repayment")}</dt><dd class="num">${format.money(total - interest)}</dd>
      <dt>${t("loan.interest_paid")}</dt><dd class="num">${format.money(interest)}</dd>
      <dt class="sum">${t("loan.together")}</dt><dd class="num sum">${format.money(total)}</dd></dl></div>`;
  }

  private detail(r: LoanContract, today: Date) {
    const { t, format, adding } = this;
    const c = courseOf(r, today);
    const movement = lastYear(c, today);
    const until = shiftMonth(monthOf(today), CHART_AHEAD);
    const value = (e: Event) => (e.target as HTMLInputElement).value;
    const types: LoanBookingType[] = r.loan.type === "credit_line" ? ["draw", "extra", "balance"] : ["extra", "balance"];
    return html`
      <div><p class="hero num">${format.money(c.balance)}</p><p class="small">${this.outlook(r, c)}</p></div>
      <div class="btn-row">${types.map(
        (k) => html`<button type="button" class="chip" aria-pressed=${k === adding} @click=${() => (k === adding ? (this.adding = undefined) : this.startAdding(k))}>${t(`loan.add_${k}`)}</button>`
      )}</div>
      ${adding
        ? html`<form @submit=${(e: Event) => this.add(e, r)}>
            <p class="soft small">${t(`loan.${adding}_help`)}</p>
            <div class="fields">
              <label class="field">${t(adding === "balance" ? "loan.balance" : "field.amount")}
                <input id="loan-amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${format.decimal(0)} .value=${this.amount} @input=${(e: Event) => (this.amount = value(e))} /></label>
              <label class="field">${t("field.date")}
                <input class="input" type="date" required min=${r.loan.balance_date} .value=${this.date} @input=${(e: Event) => (this.date = value(e))} /></label>
              <label class="field wide">${t("field.note")}
                <input class="input" maxlength="200" autocomplete="off" .value=${this.note} @input=${(e: Event) => (this.note = value(e))} /></label>
            </div>
            <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${t("common.save")}</button></div>
          </form>`
        : nothing}
      <fb-debt-chart .months=${c.months.filter((m) => m.key <= until)} .t=${t} .format=${format}></fb-debt-chart>
      <div class="group"><h3>${this.since([r], today)}</h3><p class="small">${this.drawnAgain(r, movement)}</p>${this.facts(movement)}</div>
      ${this.nextPayment(r, c)}
      ${c.payments.size ? html`<div class="group"><h3>${t("loan.plan")}</h3><p class="soft small">${t("loan.plan_help")}</p>
        <fb-loan-plan .months=${c.months} .t=${t} .format=${format}></fb-loan-plan></div>` : nothing}
      ${c.interestAhead > 0 && !c.endless ? html`<p class="soft small">${t("loan.interest_ahead", { amount: format.money(c.interestAhead) })}</p>` : nothing}
      ${r.loan.bookings.length
        ? html`<div class="group"><h3>${t("loan.bookings")}</h3><ul class="bookings">${[...r.loan.bookings].reverse().map(
            (b) => html`<li><span>${t(`loan.${b.type}`)} <span class="soft small">${format.day(toDate(b.date))}${b.note ? ` · ${b.note}` : ""}</span></span>
              <span class="num">${format.money(b.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${t("booking.delete")}: ${t(`loan.${b.type}`)} ${format.money(b.amount)}`} @click=${() => this.drop(r, b)}>${icon(mdiDelete)}</button></li>`
          )}</ul></div>`
        : nothing}
      <p class="soft small">${t("loan.estimate")}</p>
      <div class="btn-row">
        <button type="button" class="btn" @click=${() => this.show({ sheet: "edit", id: r.id })}>${t("loan.edit")}</button>
        <button type="button" class="btn btn--quiet" @click=${() => this.show({ sheet: "stop", id: r.id })}>${t("loan.stop")}</button>
      </div>`;
  }

  private sheet(contracts: LoanContract[], today: Date) {
    const { open, t, store, format } = this;
    if (!open) return nothing;
    const r = "id" in open ? contracts.find((x) => x.id === open.id) : undefined;
    if (open.sheet !== "new" && !r) return nothing;
    const stop = async () => {
      const { loan, amount, changes } = r!;
      const put = (value: typeof loan | null) => store.patchContract("monthly_expenses", r!.id, { loan: value, ...(value ? { amount, changes } : asEntered(r!, today)) });
      if (await store.attempt(() => put(null), { text: t("loan.stopped", { name: r!.description }), undo: () => put(loan) })) this.closeSheet();
    };
    const heading = open.sheet === "new" ? t("loan.new") : open.sheet === "edit" ? t("loan.edit") : open.sheet === "stop" ? t("loan.stop") : r!.description;
    return html`<fb-sheet .heading=${heading} .closeLabel=${t("common.close")} @closed=${() => (this.open = undefined)}>
      ${open.sheet === "detail"
        ? this.detail(r!, today)
        : open.sheet === "stop"
          ? html`<p>${t("loan.stop_help", { name: r!.description })}</p>
              <div class="btn-row"><button type="button" class="btn btn--danger" @click=${stop}>${t("loan.stop")}</button>
                <button type="button" class="btn" @click=${() => this.show({ sheet: "detail", id: r!.id })}>${t("common.cancel")}</button></div>`
          : html`<fb-loan-form .entry=${r} .store=${store} .t=${t} .format=${format}
              @done=${() => (r ? this.show({ sheet: "detail", id: r.id }) : this.closeSheet())}></fb-loan-form>`}
    </fb-sheet>`;
  }

  render() {
    const { t } = this;
    const today = new Date();
    const contracts = loansOf(this.store.data!);
    const list = contracts.map((r) => ({ r, c: courseOf(r, today) })).sort((a, b) => b.c.balance - a.c.balance);
    return html`<div class="stack">
      ${list.length
        ? html`${this.summary(list.map((x) => x.r), list.map((x) => x.c), today)}
            <section class="card loans"><ul>${list.map(({ r, c }) => this.row(r, c, today))}</ul></section>`
        : html`<section class="card"><h2>${t("loan.empty_title")}</h2><p class="soft">${t("loan.empty")}</p></section>`}
      <button type="button" class="btn add" @click=${() => this.show({ sheet: "new" })}>${icon(mdiPlus)}${t("loan.new")}</button>
      ${this.sheet(contracts, today)}
    </div>`;
  }
}
