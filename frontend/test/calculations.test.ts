import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  addUp, applies, calculate, cancellationDeadline, dueInMonth, nextDueDate, sum, transfers, upcomingPayments,
} from "../src/lib/calculations.ts";
import { monthOf, shiftMonth } from "../src/lib/dates.ts";
import type { Budget, Income, MonthlyExpense, PeriodicExpense, VariableExpense } from "../src/shared/types.ts";

const people = ["a", "b"].map((id, color) => ({ id, name: id.toUpperCase(), color }));
const budget = (o: Partial<Budget> = {}): Budget => ({
  household: { name: "Test", mode: "accrual", variable_enabled: false },
  people,
  expense_categories: [{ id: "k", name: "K", is_savings: false, limit: null }, { id: "s", name: "S", is_savings: true, limit: null }],
  income_categories: [{ id: "i", name: "I" }],
  monthly_expenses: [], periodic_expenses: [], variable_expenses: [], income: [], monthly_settlements: [],
  ...o,
});
const income = (person_id: string, amount: number, month = "2026-10-01"): Income => ({ id: person_id + month, person_id, category_id: "i", month, amount });
const monthly = (o: Partial<MonthlyExpense>): MonthlyExpense => ({
  id: "m", category_id: "k", person_id: "a", description: "M", kind: "shared", amount: 0, changes: [], specials: [], valid_from: null,
  valid_until: null, notice_period_days: null, renewal_date: null, created_at: null, ...o,
});
const periodic = (o: Partial<PeriodicExpense>): PeriodicExpense => ({ ...monthly({}), interval_months: 12, due_date: "2026-10-01", ...o });
const variable = (o: Partial<VariableExpense>): VariableExpense => ({
  id: "v", category_id: "k", person_id: "a", kind: "shared", amount: 0, date: "2026-10-05", note: null, place: null, created_at: null, ...o,
});
const iso = (d: Date) => `${monthOf(d)}-${String(d.getDate()).padStart(2, "0")}`;
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.001, `${a} ≠ ${b}`);

describe("contracts", () => {
  it("treats empty bounds as unlimited and compares by month", () => {
    assert.equal(applies({ valid_from: null, valid_until: null }, "2026-10"), true);
    assert.equal(applies({ valid_from: "2026-10-15", valid_until: null }, "2026-10"), true);
    assert.equal(applies({ valid_from: "2026-11-01", valid_until: null }, "2026-10"), false);
    assert.equal(applies({ valid_from: null, valid_until: "2026-09-30" }, "2026-10"), false);
  });
  it("is due every interval months", () => {
    const e = { due_date: "2026-01-15", interval_months: 3 };
    assert.deepEqual(["2026-01", "2026-04", "2026-02", "2027-01", "2025-10"].map((m) => dueInMonth(e, m)), [true, true, false, true, true]);
  });
  it("finds the next due date on or after the reference", () => {
    const e = { due_date: "2026-01-15", interval_months: 12 };
    assert.equal(iso(nextDueDate(e, new Date(2026, 0, 15, 18))), "2026-01-15");
    assert.equal(iso(nextDueDate(e, new Date(2026, 0, 16))), "2027-01-15");
  });
  it("keeps the end of the month instead of slipping into the next one", () => {
    const next = (due_date: string, interval_months: number, since: Date) => iso(nextDueDate({ due_date, interval_months }, since));
    assert.equal(next("2025-08-31", 6, new Date(2026, 1, 1)), "2026-02-28");
    assert.equal(next("2025-08-31", 6, new Date(2026, 2, 1)), "2026-08-31");
    assert.equal(next("2026-01-31", 1, new Date(2026, 2, 1)), "2026-03-31");
    assert.equal(next("2024-02-29", 12, new Date(2027, 0, 1)), "2027-02-28");
  });
  it("counts the cancellation deadline back from the renewal", () => {
    const today = new Date(2026, 9, 16);
    assert.equal(cancellationDeadline(monthly({ renewal_date: "2027-01-01" }), today), null);
    assert.equal(iso(cancellationDeadline(monthly({ notice_period_days: 30, renewal_date: "2027-03-31" }), today)!.deadline), "2027-03-01");
    assert.equal(iso(cancellationDeadline(monthly({ notice_period_days: 30, renewal_date: "2020-03-31" }), today)!.renewal), "2027-03-31");
    assert.equal(iso(cancellationDeadline(monthly({ notice_period_days: 30, renewal_date: "2030-03-31" }), today)!.renewal), "2030-03-31");
    assert.equal(cancellationDeadline(monthly({ notice_period_days: 30, valid_until: "2020-01-01", renewal_date: "2027-01-01" }), today), null);
  });
  it("agrees with the reminders sent by the integration", () => {
    const cases = JSON.parse(readFileSync(new URL("../../tests/fixtures/deadlines.json", import.meta.url), "utf8"));
    for (const { expense, today, deadline } of cases) {
      const [year, month, day] = today.split("-").map(Number);
      const found = cancellationDeadline(expense, new Date(year, month - 1, day));
      assert.equal(found && iso(found.deadline), deadline, JSON.stringify(expense));
    }
  });
  it("lists payments of the next two weeks, but not of ended contracts", () => {
    const data = budget({ periodic_expenses: [
      periodic({ id: "1", due_date: "2025-01-05" }), periodic({ id: "2", due_date: "2025-02-05" }),
      periodic({ id: "3", due_date: "2025-01-05", valid_until: "2026-12-31" }),
    ] });
    assert.deepEqual(upcomingPayments(data, new Date(2026, 11, 26)).map((p) => p.expense.id), ["1"]);
  });
});

describe("calculate", () => {
  it("splits shared costs by income", () => {
    const r = calculate(budget({ income: [income("a", 3000), income("b", 1000)], monthly_expenses: [monthly({ amount: 400 })] }), "2026-10");
    near(r.share.a, 0.75);
    near(r.baseLoad.target.a, 300);
    near(r.baseLoad.balance.a, -100);
    near(r.baseLoad.balance.b, 100);
    near(r.budget.a, 2700);
    near(r.budget.b, 900);
  });
  it("keeps own expenses and savings out of the settlement", () => {
    const r = calculate(budget({ income: [income("a", 1000), income("b", 1000)],
      monthly_expenses: [monthly({ kind: "own", amount: 200 }), monthly({ id: "n", category_id: "s", amount: 100 })] }), "2026-10");
    assert.equal(r.baseLoad.total, 0);
    assert.equal(r.savings.a, 100);
    near(r.budget.a, 700);
  });
  it("spreads periodic costs or books them when due", () => {
    const list = { periodic_expenses: [periodic({ kind: "own", amount: 120 })] };
    const cash = budget({ ...list, household: { name: "", mode: "cash", variable_enabled: false } });
    near(calculate(budget(list), "2026-05").ownPeriodic.a, 10);
    assert.equal(calculate(cash, "2026-10").ownPeriodic.a, 120);
    assert.equal(calculate(cash, "2026-05").ownPeriodic.a, 0);
    near(calculate(cash, "2026-05").provision.a, 10);
  });
  it("counts variable expenses only when enabled, settled separately", () => {
    const list = { variable_expenses: [variable({ amount: 50 })], income: [income("a", 1000), income("b", 1000)] };
    assert.equal(calculate(budget(list), "2026-10").consumption.total, 0);
    const r = calculate(budget({ ...list, household: { name: "", mode: "accrual", variable_enabled: true } }), "2026-10");
    near(r.consumption.balance.b, 25);
    assert.equal(r.baseLoad.balance.a, 0);
  });
  it("keeps shared costs in the total while no income is entered yet", () => {
    const r = calculate(budget({ monthly_expenses: [monthly({ amount: 400 })] }), "2026-10");
    assert.equal(r.baseLoad.balance.a, 0);
    assert.equal(r.baseLoad.balance.b, 0);
    near(r.expenses.a, 400);
    near(r.budget.a, -400);
  });
  it("ignores other months and does not divide by zero without income", () => {
    const r = calculate(budget({ income: [income("a", 500, "2026-09-01")], monthly_expenses: [monthly({ amount: 100 })] }), "2026-10");
    assert.equal(r.totalIncome, 0);
    assert.equal(r.share.a, 0);
  });
});

describe("transfers", () => {
  const group = ["a", "b", "c", "d"].map((id, color) => ({ id, name: id, color }));
  const plain = (balance: Record<string, number>, n: number) => transfers(group.slice(0, n), balance).map((x) => [x.from.id, x.to.id, x.amount]);
  it("names one payment for two people", () => {
    assert.deepEqual(plain({ a: -100, b: 100 }, 2), [["b", "a", 100]]);
    assert.deepEqual(plain({ a: 0.001, b: -0.001 }, 2), []);
  });
  it("names every payment for more people", () => {
    assert.deepEqual(plain({ a: -600, b: 300, c: 300 }, 3), [["b", "a", 300], ["c", "a", 300]]);
    assert.deepEqual(plain({ a: 50, b: 30, c: -60, d: -20 }, 4), [["a", "c", 50], ["b", "c", 10], ["b", "d", 20]]);
  });
  it("adds both parts up", () => {
    assert.equal(sum(addUp({ a: 1, b: 2 }, { a: 3, b: -2 })), 4);
  });
});

it("moves across years", () => {
  assert.equal(shiftMonth("2026-12", 1), "2027-01");
  assert.equal(shiftMonth("2026-01", -1), "2025-12");
});
