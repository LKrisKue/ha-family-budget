import { css, html, nothing } from "lit";
import { property, query, state } from "lit/decorators.js";
import { isoDay, toDate } from "../lib/dates.ts";
import { parseAmount } from "../lib/format.ts";
import { icon, mdiDelete } from "../shared/icons.ts";
import { newId } from "../shared/id.ts";
import type { Contract, SpecialPayment } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import type { ContractType } from "./contract-form.ts";
import { ViewElement } from "./view-element.ts";

/** One-off payments of a contract: back payments, penalties, refunds. Every change is saved at once. */
export class SpecialsEditor extends ViewElement {
  @property() type: ContractType = "monthly_expenses";
  @property() contractId = "";
  @state() private amount = "";
  @state() private refund = false;
  @state() private date = isoDay(new Date());
  @state() private note = "";
  @state() private busy = false;
  @query("#amount") private amountInput!: HTMLInputElement;

  static styles = [
    base,
    css`
      form { display: flex; flex-direction: column; gap: var(--sp-4); }
      li { display: grid; grid-template-columns: 1fr auto 44px; align-items: center; gap: var(--sp-2); min-height: 52px; }
      li + li { border-top: 1px solid var(--border); }
      li span:first-child { overflow-wrap: anywhere; }
      .stack { gap: var(--sp-5); }
    `,
  ];

  private get contract(): Contract | undefined {
    return (this.store.data![this.type] as Contract[]).find((r) => r.id === this.contractId);
  }

  private save(specials: SpecialPayment[]): Promise<unknown> {
    return this.store.patchContract(this.type, this.contractId, { specials });
  }

  private add = async (e: Event): Promise<void> => {
    e.preventDefault();
    const value = parseAmount(this.amount);
    if (!value || !this.date) return this.amountInput.focus();
    const before = this.contract!.specials;
    const entry = { id: newId(), date: this.date, amount: this.refund ? -value : value, note: this.note.trim() || null };
    this.busy = true;
    const ok = await this.store.attempt(() => this.save([...before, entry]), {
      text: this.t("booking.booked", { text: this.format.money(entry.amount) }),
      undo: () => this.save(this.contract!.specials.filter((s) => s.id !== entry.id)),
    });
    this.busy = false;
    if (ok) {
      this.amount = "";
      this.note = "";
    }
  };

  private drop(entry: SpecialPayment): void {
    void this.store.attempt(() => this.save(this.contract!.specials.filter((s) => s.id !== entry.id)), {
      text: this.t("booking.deleted", { text: this.format.money(entry.amount) }),
      undo: () => this.save([...this.contract!.specials, entry]),
    });
  }

  render() {
    const { t, format, contract } = this;
    if (!contract) return nothing;
    const value = (e: Event) => (e.target as HTMLInputElement).value;
    return html`<div class="stack">
      <p class="soft">${t("special.help")}</p>
      <form @submit=${this.add}>
        <div class="chips" role="group" aria-label=${t("field.kind")}>
          <button type="button" class="chip" aria-pressed=${!this.refund} @click=${() => (this.refund = false)}>${t("special.cost")}</button>
          <button type="button" class="chip" aria-pressed=${this.refund} @click=${() => (this.refund = true)}>${t("special.refund")}</button>
        </div>
        <div class="fields">
          <label class="field">${t("field.amount")}
            <input id="amount" class="input input--amount" inputmode="decimal" autocomplete="off" placeholder=${format.decimal(0)}
              .value=${this.amount} @input=${(e: Event) => (this.amount = value(e))} /></label>
          <label class="field">${t("field.date")}
            <input class="input" type="date" required .value=${this.date} @input=${(e: Event) => (this.date = value(e))} /></label>
          <label class="field wide">${t("field.note")}
            <input class="input" maxlength="200" autocomplete="off" placeholder=${t("special.note_example")} .value=${this.note} @input=${(e: Event) => (this.note = value(e))} /></label>
        </div>
        <div class="btn-row"><button class="btn btn--primary" ?disabled=${this.busy}>${t("special.add")}</button></div>
      </form>
      ${contract.specials.length
        ? html`<ul>${[...contract.specials].reverse().map(
            (s) => html`<li><span>${s.note ?? t(s.amount < 0 ? "special.refund" : "special.cost")} <span class="soft small">${format.day(toDate(s.date))}</span></span>
              <span class="num">${format.money(s.amount)}</span>
              <button type="button" class="icon-btn icon-btn--quiet" aria-label=${`${t("booking.delete")}: ${format.money(s.amount)}, ${format.day(toDate(s.date))}`} @click=${() => this.drop(s)}>${icon(mdiDelete)}</button></li>`
          )}</ul>`
        : nothing}
    </div>`;
  }
}
