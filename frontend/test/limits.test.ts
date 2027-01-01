import assert from "node:assert/strict";
import { it } from "node:test";
import { calculate, specialsIn } from "../src/lib/calculations.ts";
import { csvRows } from "../src/lib/csv.ts";
import { parseRate } from "../src/lib/format.ts";
import { daysLeftIn, limitsIn } from "../src/lib/limits.ts";
import { byCategory, yearTrend } from "../src/lib/stats.ts";
import type { Budget, MonthlyExpense, VariableExpense } from "../src/shared/types.ts";

const contract: MonthlyExpense = {
  id: "m", category_id: "food", person_id: "a", description: "Kiste", kind: "shared", amount: 100, changes: [], specials: [], valid_from: null,
  valid_until: null, notice_period_days: null, renewal_date: null, created_at: null,
};
const booking = (category_id: string, amount: number, date = "2026-10-05"): VariableExpense => ({
  id: category_id + amount + date, category_id, person_id: "b", kind: "own", amount, date, note: null, place: null, created_at: null,
});
const data = (o: Partial<Budget> = {}): Budget => ({
  household: { name: "", mode: "accrual", variable_enabled: true },
  people: [{ id: "a", name: "A", color: 0 }, { id: "b", name: "B", color: 1 }],
  expense_categories: [
    { id: "food", name: "Essen", is_savings: false, limit: 600 }, { id: "diy", name: "Baumarkt", is_savings: false, limit: 50 },
    { id: "rest", name: "Rest", is_savings: false, limit: null }, { id: "calm", name: "Ruhe", is_savings: false, limit: 10 },
  ],
  income_categories: [], income: [{ id: "1", person_id: "a", category_id: "i", month: "2026-10-01", amount: 1000 }, { id: "2", person_id: "b", category_id: "i", month: "2026-10-01", amount: 1000 }],
  monthly_expenses: [contract], periodic_expenses: [], variable_expenses: [booking("food", 300), booking("diy", 80), booking("rest", 5), booking("food", 999, "2026-09-30")], monthly_settlements: [], ...o,
});

it("shows what is left of each limit, the tightest first", () => {
  const list = limitsIn(data(), "2026-10").map((s) => [s.category.name, s.spent, s.left]);
  assert.deepEqual(list, [["Baumarkt", 80, -30], ["Essen", 400, 200], ["Ruhe", 0, 10]]);
});

it("counts the days that are left, today included", () => {
  assert.equal(daysLeftIn("2026-10", new Date(2026, 9, 31, 23)), 1);
  assert.equal(daysLeftIn("2026-10", new Date(2026, 9, 1)), 31);
  assert.equal(daysLeftIn("2026-09", new Date(2026, 9, 1)), null);
});

it("counts one-off payments only in their month, also after the contract has ended", () => {
  const specials = [{ id: "1", date: "2026-10-20", amount: 250, note: "Nachzahlung" }, { id: "2", date: "2026-10-21", amount: -50, note: null }];
  const ended = { ...contract, valid_until: "2026-08-31", specials };
  const d = data({ monthly_expenses: [ended], variable_expenses: [] });
  assert.equal(specialsIn(ended, "2026-10"), 200);
  const r = calculate(d, "2026-10");
  // Shared: the other person owes half of it
  assert.deepEqual([r.sharedFixed.a, r.baseLoad.balance.b], [200, 100]);
  assert.equal(calculate(d, "2026-11").sharedFixed.a, 0);
  assert.equal(byCategory(d, "2026-10", { type: "", person: "", kind: "" })[0].total, 200);
  assert.equal(yearTrend(d, 2026, { type: "", person: "", kind: "" })[9].monthly, 200);
  assert.equal(limitsIn(d, "2026-10").find((s) => s.category.id === "food")!.left, 400);
  const rows = csvRows(d, "specials", (k) => k, new Date());
  assert.deepEqual([rows.length, rows[1].slice(0, 2), rows[2][5]], [3, ["2026-10-20", "Kiste"], -50]);
});

it("counts one-off payments of periodic expenses in full", () => {
  const p = { ...contract, interval_months: 12, due_date: "2026-03-01", amount: 120, specials: [{ id: "1", date: "2026-10-20", amount: 30, note: null }] };
  assert.equal(calculate(data({ monthly_expenses: [], periodic_expenses: [p] }), "2026-10").sharedPeriodic.a, 40);
});

it("reads interest rates with three decimals", () => {
  assert.deepEqual(["4,995", "4.995", "7,99 %", " 5 "].map(parseRate), [4.995, 4.995, 7.99, 5]);
  assert.ok(Number.isNaN(parseRate("x")));
});
