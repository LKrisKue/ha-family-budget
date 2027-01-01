import assert from "node:assert/strict";
import { it } from "node:test";
import { courseOf, lastYear, loansOf, netChange, planYears, totalCourse, type LoanContract } from "../src/lib/loans.ts";
import { calculate } from "../src/lib/calculations.ts";
import { asEntered, costIn, isCalculated } from "../src/lib/cost.ts";
import type { Budget, Loan, LoanBooking, MonthlyExpense } from "../src/shared/types.ts";

const loan = (o: Partial<Loan> = {}): Loan => ({
  type: "installment", balance: 10_000, balance_date: "2026-01-01", interest: { amount: 5, changes: [] }, payment_day: 1, limit: null, bookings: [], ...o,
});
const contract = (l: Partial<Loan> = {}, o: Partial<MonthlyExpense> = {}): LoanContract => ({
  id: "m", category_id: "k", person_id: "a", description: "M", kind: "shared", amount: 438.71, changes: [], specials: [], valid_from: null,
  valid_until: null, notice_period_days: null, renewal_date: null, created_at: null, ...o, loan: loan(l),
});
let id = 0;
const booking = (type: LoanBooking["type"], date: string, amount: number): LoanBooking => ({ id: String(id++), type, date, amount, note: null });
const start = new Date(2026, 0, 1);
const at = (c: ReturnType<typeof courseOf>, key: string) => c.months.find((m) => m.key === key)?.balance;

it("matches a bank's repayment plan", () => {
  // 10,000 at 5 % over 24 months: 438.71 a month, 529.14 interest in total
  const c = courseOf(contract(), start);
  assert.equal(at(c, "2026-02"), 9602.96); // 41.67 interest, 397.04 repaid
  assert.equal(at(c, "2026-03"), 9204.26); // 40.01 interest
  assert.equal(c.paidOff, "2028-01"); // 24 instalments, the first in February 2026
  assert.ok(Math.abs(c.interestAhead - 529.14) < 0.1, String(c.interestAhead));
  assert.deepEqual([c.residual, c.endless], [0, false]);
});

it("does not depend on the payment day, also at the end of the month", () => {
  const months = (day: string, payment_day: number) => courseOf(contract({ balance_date: day, payment_day }), start).interestAhead;
  for (const [day, n] of [["2026-01-15", 15], ["2026-01-31", 31], ["2026-02-28", 30]] as const) {
    assert.ok(Math.abs(months(day, n) - 529.14) < 3.5, `${n}: ${months(day, n)}`);
  }
  // Balance known in between: the interest since the last instalment is not forgotten
  const between = courseOf(contract({ balance_date: "2026-01-16" }), start);
  assert.equal(at(between, "2026-02"), 9602.96);
});

it("splits what happened from what is expected", () => {
  const c = courseOf(contract(), new Date(2026, 2, 1));
  assert.equal(c.balance, 9204.26);
  const year = lastYear(c, new Date(2026, 2, 1));
  assert.deepEqual([year.repaid.toFixed(2), year.interest.toFixed(2)], ["795.74", "81.68"]);
  assert.equal(c.months.find((m) => m.key === "2026-02")!.forecast, false);
  assert.equal(c.months.find((m) => m.key === "2026-04")!.forecast, true);
  // The instalment of this month is still to come
  assert.equal(courseOf(contract({ payment_day: 20, balance_date: "2026-01-20" }), new Date(2026, 2, 1)).balance, 9602.96);
});

it("reveals that repaid money was drawn again", () => {
  const draws = ["2026-02-10", "2026-05-10", "2026-08-10"].map((d) => booking("draw", d, 1500));
  const today = new Date(2026, 11, 31);
  const r = contract({ type: "credit_line", limit: 12_000, bookings: draws });
  const c = courseOf(r, today);
  const year = lastYear(c, today);
  assert.equal(year.drawn, 4500);
  assert.ok(year.repaid > 4200 && year.repaid < 4500, String(year.repaid));
  assert.ok(netChange(year) > 0);
  assert.ok(Math.abs(c.balance - (10_000 + netChange(year))) < 0.01);
});

it("counts draws and additional repayments from their day on", () => {
  const plain = { amount: 0, changes: [] };
  const none = contract({ interest: { amount: 12, changes: [] }, bookings: [booking("draw", "2026-01-16", 1000)] }, plain);
  // 1 % on 10,000 for the month and on 1,000 for half of it
  assert.equal(at(courseOf(none, start), "2026-01"), 11_000);
  const c = courseOf(none, new Date(2026, 1, 1));
  assert.equal(c.balance, 11_105);
  assert.equal(c.endless, true);
  const extra = courseOf(contract({ bookings: [booking("extra", "2026-01-10", 50_000)] }), new Date(2026, 1, 15));
  assert.deepEqual([extra.balance < 20, extra.paidOff], [true, "2026-01"]);
});

it("takes over the bank's balance and shows the difference", () => {
  const c = courseOf(contract({ bookings: [booking("balance", "2026-02-15", 9650)] }), new Date(2026, 1, 20));
  assert.equal(c.balance, 9650);
  assert.equal(lastYear(c, new Date(2026, 1, 20)).adjusted.toFixed(2), "47.04");
});

it("follows changes of instalment and interest", () => {
  const faster = courseOf(contract({}, { changes: [{ from: "2026-07-01", amount: 900 }] }), start);
  assert.ok(faster.paidOff! < "2027-08", faster.paidOff!);
  const dearer = courseOf(contract({ interest: { amount: 5, changes: [{ from: "2026-03-01", amount: 11 }] } }), start);
  assert.equal(at(dearer, "2026-02"), 9602.96);
  assert.ok(dearer.interestAhead > 1000);
  // No instalment yet, but one is agreed: not endless
  assert.equal(courseOf(contract({}, { amount: 0, changes: [{ from: "2026-06-01", amount: 500 }] }), start).endless, false);
});

it("names the rest when the contract ends first, and debt that never ends", () => {
  const ends = courseOf(contract({}, { valid_until: "2026-12-01" }), start);
  assert.equal(ends.paidOff, null);
  assert.equal(ends.months.at(-1)!.key, "2026-12");
  assert.ok(ends.residual > 5500 && ends.residual < 5700, String(ends.residual));
  const low = courseOf(contract({}, { amount: 41.67 }), start);
  assert.deepEqual([low.endless, low.paidOff], [true, null]);
});

it("works without interest and with a loan paid off long ago", () => {
  const free = courseOf(contract({ balance: 300, interest: { amount: 0, changes: [] } }, { amount: 100 }), new Date(2026, 9, 1));
  assert.deepEqual([free.balance, free.paidOff, free.interestAhead], [0, "2026-04", 0]);
});

it("adds loans up without inventing new debt", () => {
  const today = new Date(2026, 9, 15);
  const old = contract();
  const recordedLater = contract({ balance: 5000, balance_date: "2026-06-01" }, { id: "b" });
  const taken = contract({ balance: 2000, balance_date: "2026-08-01" }, { id: "c", valid_from: "2026-08-01" });
  const sum = (list: LoanContract[]) => totalCourse(list, list.map((r) => courseOf(r, today)), today, 120);
  assert.equal(sum([old, recordedLater])[0].key, "2026-06");
  const withNew = sum([old, taken]);
  assert.equal(withNew[0].key, "2026-01");
  const jump = withNew.find((m) => m.key === "2026-08")!.balance - withNew.find((m) => m.key === "2026-07")!.balance;
  assert.ok(jump > 1500, String(jump));
  assert.equal(lastYear(courseOf(taken, today), today).opened, 2000);
  assert.equal(withNew.at(-1)!.balance, 0);
  assert.deepEqual(totalCourse([], [], today, 12), []);
  assert.equal(loansOf({ monthly_expenses: [old, { ...old, loan: null }] } as unknown as Budget).length, 1);
});

it("ends with the bank's last instalment when a new loan starts between two payment days", () => {
  // Invented figures, checked against 30/360 by hand: 27 days of interest before the first instalment
  const fresh = { balance: 10_000, balance_date: "2026-03-03", payment_day: 30 };
  const c = courseOf(contract(fresh, { valid_from: "2026-03-30" }), start);
  const old = courseOf(contract(fresh), start);
  assert.equal(at(c, "2026-03"), 9598.79); // 37.50 interest
  assert.equal(at(old, "2026-03"), 9602.96); // running for longer: a whole month
  assert.equal(c.paidOff, "2028-02");
  assert.ok(c.finalPayment > 430 && c.finalPayment < 438.71, String(c.finalPayment));
});

it("charges repayment and interest of a credit line apart", () => {
  const line = { type: "credit_line" as const, balance: 5000, balance_date: "2026-06-30", payment_day: 30, interest: { amount: 9, changes: [] }, repayment: { percent: 2, amount: 50 } };
  const r = contract(line, { amount: 80 });
  // Entered before, calculated from the first payment day after the known debt
  assert.deepEqual(["2026-05", "2026-06", "2026-07", "2026-08"].map((k) => costIn(r, k)), [80, 80, 137.5, 134.75]); // 100 + 37.50, 98 + 36.75
  assert.deepEqual([isCalculated(r, "2026-06"), isCalculated(r, "2026-07")], [false, true]);
  const c = courseOf(r, new Date(2026, 7, 15));
  assert.deepEqual([at(c, "2026-07"), at(c, "2026-08")], [4900, 4802]);
  assert.deepEqual(c.payments.get("2026-08"), { total: 134.75, interest: 36.75, ahead: true });
  // Below 2,500 the minimum applies, so it ends; afterwards it costs nothing
  assert.ok(c.paidOff && !c.endless);
  assert.equal(costIn(r, "2050-01"), 0);
  const late = [...c.payments].at(-2)![1];
  assert.ok(Math.abs(late.total - late.interest - 50) < 0.001);
  // A draw raises the next charge
  const drawn = contract({ ...line, bookings: [booking("draw", "2026-07-30", 1000)] }, { amount: 80 });
  assert.equal(costIn(drawn, "2026-08"), 162.25); // 118 + 44.25
  // Fixed repayment
  assert.equal(costIn(contract({ ...line, repayment: { percent: null, amount: 100 } }), "2026-08"), 136.75);
  // It counts like that in the month, and stays when the loan is no longer calculated
  const data = { household: { name: "", mode: "accrual", variable_enabled: false }, people: [{ id: "a", name: "A", color: 0 }], expense_categories: [{ id: "k", name: "K", is_savings: false, limit: null }],
    income_categories: [], monthly_expenses: [r], periodic_expenses: [], variable_expenses: [], income: [], monthly_settlements: [] } as Budget;
  assert.equal(calculate(data, "2026-08").sharedFixed.a, 134.75);
  const kept = { ...r, ...asEntered(r, new Date(2026, 7, 15)), loan: null };
  assert.deepEqual(["2026-06", "2026-07", "2026-08", "2026-09"].map((k) => costIn(kept, k)), [80, 137.5, 134.75, 134.75]);
});

it("lists the repayment plan by year", () => {
  const r = contract({ bookings: [booking("extra", "2026-06-15", 500)] });
  const c = courseOf(r, start);
  const plan = planYears(c.months);
  assert.deepEqual(plan.map((y) => y.year), ["2026", "2027"]); // the extra repayment ends it before 2028
  // Everything borrowed is repaid, and the interest is what the course says
  const sum = (f: "repaid" | "interest") => plan.reduce((a, y) => a + y[f], 0);
  assert.ok(Math.abs(sum("repaid") - 10_000) < 0.01, String(sum("repaid")));
  assert.ok(Math.abs(sum("interest") - c.interestAhead) < 0.01);
  assert.equal(plan[0].months[0].key, "2026-02"); // nothing was paid in January
  const june = plan[0].months.find((m) => m.key === "2026-06")!;
  assert.ok(june.extra === 500 && Math.abs(june.repaid + june.interest - 938.71) < 0.01);
  assert.equal(plan[1].balance, 0);
});
