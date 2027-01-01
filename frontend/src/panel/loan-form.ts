import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { isoDay, monthOf, shiftMonth } from "../lib/dates.ts";
import { parseAmount, parseRate } from "../lib/format.ts";
import type { LoanContract } from "../lib/loans.ts";
import { asEntered } from "../lib/cost.ts";
import { amountIn, changeFrom } from "../lib/prices.ts";
import type { Loan, LoanRepayment, MonthlyExpense } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { ViewElement } from "./view-element.ts";

/** One amount with the interest in it, or the repayment as a share or a fixed amount with the interest on top */
type Charge = "total" | "percent" | "fixed";

/** Turns a monthly expense into a loan, or changes one. Fires "done" when the sheet may close. */
export class LoanForm extends ViewElement {
  @property({ attribute: false }) entry?: LoanContract;
  @state() private contractId = "";
  @state() private type: Loan["type"] = "installment";
  @state() private balance = "";
  @state() private date = isoDay(new Date());
  @state() private rate = "";
  /** Month from which a changed rate applies; empty means from the beginning */
  @state() private rateFrom = monthOf(new Date());
  @state() private day = 1;
  @state() private limit = "";
  /** What is charged every month */
  @state() private charge: Charge = "total";
  @state() private percent = "";
  @state() private repayment = "";
  /** First and last instalment are the period of the expense */
  @state() private from = "";
  @state() private until = "";
  @state() private busy = false;

  static styles = [base, css`form { display: flex; flex-direction: column; gap: var(--sp-4); }`];

  connectedCallback(): void {
    super.connectedCallback();
    const { entry, format } = this;
    if (!entry) return;
    const { loan } = entry;
    this.contractId = entry.id;
    this.type = loan.type;
    this.balance = format.decimal(loan.balance);
    this.date = loan.balance_date;
    this.rate = format.plain(this.currentRate);
    this.day = loan.payment_day;
    this.limit = loan.limit ? format.decimal(loan.limit) : "";
    if (loan.repayment) {
      this.charge = loan.repayment.percent === null ? "fixed" : "percent";
      this.percent = format.plain(loan.repayment.percent ?? 2);
      this.repayment = format.decimal(loan.repayment.amount);
    }
    this.from = entry.valid_from ?? "";
    this.until = entry.valid_until ?? "";
  }

  private get currentRate(): number {
    return this.entry ? amountIn(this.entry.loan.interest, monthOf(new Date())) : 0;
  }

  /** Monthly expenses that are no loans yet */
  private get candidates(): MonthlyExpense[] {
    return this.store.data!.monthly_expenses.filter((r) => !r.loan).sort((a, b) => a.description.localeCompare(b.description));
  }

  private pick(id: string): void {
    this.contractId = id;
    const picked = this.candidates.find((r) => r.id === id);
    this.from = picked?.valid_from ?? "";
    this.until = picked?.valid_until ?? "";
  }

  private setCharge(charge: Charge): void {
    this.charge = charge;
    // Common terms of a credit line, to be overwritten
    if (charge === "percent") {
      this.percent ||= this.format.plain(2);
      this.repayment ||= this.format.decimal(50);
    }
  }

  private get chosenRepayment(): LoanRepayment | null {
    if (this.type !== "credit_line" || this.charge === "total") return null;
    return { percent: this.charge === "percent" ? parseRate(this.percent) : null, amount: parseAmount(this.repayment) };
  }

  private get rateChanged(): boolean {
    return !!this.entry && parseRate(this.rate) !== this.currentRate;
  }

  private submit = async (e: Event): Promise<void> => {
    e.preventDefault();
    const { entry, store } = this;
    const rate = parseRate(this.rate);
    if (!this.contractId || Number.isNaN(rate)) return;
    const interest = !entry
      ? { amount: rate, changes: [] }
      : !this.rateChanged
        ? entry.loan.interest
        : this.rateFrom
          ? changeFrom(entry.loan.interest, this.rateFrom, rate)
          : { amount: rate, changes: [] };
    const loan: Loan = {
      type: this.type,
      balance: parseAmount(this.balance),
      balance_date: this.date,
      interest,
      payment_day: this.day,
      limit: this.type === "credit_line" && parseAmount(this.limit) ? parseAmount(this.limit) : null,
      repayment: this.chosenRepayment,
      bookings: entry?.loan.bookings ?? [],
    };
    // Back to an entered amount: the months so far keep what was calculated
    const prices = entry?.loan.repayment && !loan.repayment ? asEntered(entry, new Date()) : {};
    this.busy = true;
    const ok = await store.attempt(() => store.patchContract("monthly_expenses", this.contractId, { ...prices, loan, valid_from: this.from || null, valid_until: this.until || null }));
    this.busy = false;
    if (ok) this.dispatchEvent(new CustomEvent("done"));
  };

  render() {
    const { t, format, entry, candidates } = this;
    if (!entry && !candidates.length) return html`<p>${t("loan.no_contract")}</p>`;
    const value = (e: Event) => (e.target as HTMLInputElement | HTMLSelectElement).value;
    const now = monthOf(new Date());
    // A new rate can start any month of the recording, and up to a year ahead
    const first = this.date.slice(0, 7);
    const months = Array.from({ length: 37 }, (_, i) => shiftMonth(now, i - 24)).filter((k) => k > first);
    const firstBooking = entry?.loan.bookings[0]?.date;
    return html`<form @submit=${this.submit}>
      ${entry
        ? nothing
        : html`<label class="field">${t("loan.contract")}
              <select class="input" required @change=${(e: Event) => this.pick(value(e))}>
                <option value="">${t("master.choose")}</option>
                ${candidates.map((r) => html`<option value=${r.id} .selected=${r.id === this.contractId}>${r.description} · ${format.money(amountIn(r, now))}</option>`)}
              </select></label>
            <p class="soft small">${t("loan.contract_help")}</p>`}
      <div class="group" role="group" aria-labelledby="type"><span class="label" id="type">${t("loan.type")}</span>
        <div class="chips">${(["installment", "credit_line"] as const).map(
          (k) => html`<button type="button" class="chip" aria-pressed=${k === this.type} @click=${() => (this.type = k)}>${t(`loan.${k}`)}</button>`
        )}</div></div>
      <div class="fields">
        <label class="field">${t(entry ? "loan.first_balance" : "loan.balance")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[0-9].*" placeholder=${format.decimal(0)}
            .value=${this.balance} @input=${(e: Event) => (this.balance = value(e))} /></label>
        <label class="field">${t("loan.as_of")}
          <input class="input" type="date" required max=${firstBooking ?? isoDay(new Date())} .value=${this.date} @input=${(e: Event) => (this.date = value(e))} /></label>
        <p class="soft small wide">${t("loan.balance_help")}</p>
        <label class="field">${t("loan.rate")}
          <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*" placeholder=${format.plain(5.99)}
            .value=${this.rate} @input=${(e: Event) => (this.rate = value(e))} /></label>
        <label class="field">${t("loan.payment_day")}
          <select class="input" @change=${(e: Event) => (this.day = +value(e))}>
            ${Array.from({ length: 31 }, (_, i) => i + 1).map((n) => html`<option value=${n} .selected=${n === this.day}>${n}.</option>`)}
          </select></label>
        ${this.rateChanged && months.length
          ? html`<label class="field wide">${t("loan.rate_from")}
              <select class="input" @change=${(e: Event) => (this.rateFrom = value(e))}>
                <option value="" .selected=${!this.rateFrom}>${t("loan.rate_always")}</option>
                ${months.map((k) => html`<option value=${k} .selected=${k === this.rateFrom}>${format.month(k)}</option>`)}
              </select></label>`
          : nothing}
        ${this.type === "credit_line"
          ? html`<label class="field">${t("loan.limit")}
              <input class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${format.decimal(0)}
                .value=${this.limit} @input=${(e: Event) => (this.limit = value(e))} /></label>
            <label class="field wide">${t("loan.charge")}
              <select class="input" @change=${(e: Event) => this.setCharge(value(e) as Charge)}>
                ${(["total", "percent", "fixed"] as const).map((k) => html`<option value=${k} .selected=${k === this.charge}>${t(`loan.charge_${k}`)}</option>`)}
              </select></label>
            ${this.charge === "percent"
              ? html`<label class="field">${t("loan.percent")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern="\\s*[0-9]{1,2}([.,][0-9]{1,3})?\\s*%?\\s*"
                    .value=${this.percent} @input=${(e: Event) => (this.percent = value(e))} /></label>`
              : nothing}
            ${this.charge === "total"
              ? nothing
              : html`<label class="field">${t(this.charge === "percent" ? "loan.minimum" : "loan.fixed")}
                  <input class="input input--amount" required inputmode="decimal" autocomplete="off" pattern=".*[1-9].*" placeholder=${format.decimal(0)}
                    .value=${this.repayment} @input=${(e: Event) => (this.repayment = value(e))} /></label>
                <p class="soft small wide">${t("loan.charge_help")}</p>`}`
          : nothing}
        <label class="field">${t("loan.from")}
          <input class="input" type="date" .value=${this.from} @input=${(e: Event) => (this.from = value(e))} /></label>
        <label class="field">${t("loan.until")}
          <input class="input" type="date" min=${this.from || nothing} .value=${this.until} @input=${(e: Event) => (this.until = value(e))} /></label>
        <p class="soft small wide">${t("loan.until_help")}</p>
      </div>
      <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${t("common.save")}</button></div>
    </form>`;
  }
}
