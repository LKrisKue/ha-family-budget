import assert from "node:assert/strict";
import { it } from "node:test";
import { calculate, upcomingPayments } from "../src/lib/calculations.ts";
import { addPast, amountIn, changeFrom, correctIn, withoutChange, type Prices } from "../src/lib/prices.ts";
import { byCategory, yearTrend } from "../src/lib/stats.ts";
import type { Budget } from "../src/shared/types.ts";

const start: Prices = { amount: 80, changes: [] };
const months = ["2026-01", "2026-02", "2026-03", "2026-06", "2026-07"];
const over = (r: Prices) => months.map((m) => amountIn(r, m));

it("keeps earlier months when the amount changes", () => {
  const raised = changeFrom(start, "2026-03", 95);
  assert.deepEqual(over(raised), [80, 80, 95, 95, 95]);
  const twice = changeFrom(raised, "2026-07", 99);
  assert.deepEqual(over(twice), [80, 80, 95, 95, 99]);
  // In between: the later change stays
  assert.deepEqual(over(changeFrom(twice, "2026-06", 90)), [80, 80, 95, 90, 99]);
  // Same month again replaces it
  assert.deepEqual(over(changeFrom(twice, "2026-03", 85)), [80, 80, 85, 85, 99]);
  assert.deepEqual(start.changes, []);
});

it("corrects only the amount in force", () => {
  const raised = changeFrom(start, "2026-03", 95);
  assert.deepEqual(over(correctIn(raised, "2026-02", 70)), [70, 70, 95, 95, 95]);
  assert.deepEqual(over(correctIn(raised, "2026-06", 96)), [80, 80, 96, 96, 96]);
});

it("drops changes that change nothing", () => {
  const raised = changeFrom(start, "2026-03", 95);
  assert.deepEqual(changeFrom(raised, "2026-03", 80), start);
  assert.deepEqual(correctIn(raised, "2026-03", 80), start);
  assert.deepEqual(changeFrom(raised, "2026-06", 95), raised);
  assert.deepEqual(withoutChange(raised, "2026-03-01"), start);
});

it("uses the month's amount everywhere", () => {
  const contract = { id: "m", category_id: "k", person_id: "a", description: "", kind: "shared" as const, specials: [], valid_from: null, valid_until: null, notice_period_days: null, renewal_date: null, created_at: null };
  const data: Budget = {
    household: { name: "", mode: "cash", variable_enabled: false },
    people: [{ id: "a", name: "A", color: 0 }],
    expense_categories: [{ id: "k", name: "K", is_savings: false, limit: null }],
    income_categories: [], variable_expenses: [], income: [], monthly_settlements: [],
    monthly_expenses: [{ ...contract, ...changeFrom(start, "2026-03", 95) }],
    periodic_expenses: [{ ...contract, id: "p", interval_months: 12, due_date: "2025-03-10", amount: 120, changes: [{ from: "2026-03-01", amount: 240 }] }],
  };
  const none = { type: "" as const, person: "", kind: "" as const };
  const at = (key: string) => {
    const r = calculate(data, key);
    return [r.sharedFixed.a, r.sharedPeriodic.a, r.provision.a];
  };
  assert.deepEqual([at("2026-02"), at("2026-03"), at("2025-03")], [[80, 0, 10], [95, 240, 20], [80, 120, 10]]);
  assert.deepEqual([yearTrend(data, 2026, none)[1].monthly, yearTrend(data, 2026, none)[2].periodic], [80, 240]);
  assert.equal(byCategory(data, "2026-02", none)[0].total, 90);
  assert.equal(upcomingPayments(data, new Date(2026, 1, 27))[0].amount, 240);
});

it("enters a missed change after the fact", () => {
  // Stored is what applies today
  const today: Prices = { amount: 98, changes: [] };
  const once = addPast(today, "2026-06", 83);
  assert.deepEqual(over(once), [83, 83, 83, 98, 98]);
  // An even earlier one, and the month of an existing change corrects what was before it
  const twice = addPast(once, "2026-03", 77);
  assert.deepEqual(over(twice), [77, 77, 83, 98, 98]);
  assert.deepEqual(over(addPast(twice, "2026-06", 85)), [77, 77, 85, 98, 98]);
  // Entered the other way round
  assert.deepEqual(addPast(addPast(today, "2026-03", 77), "2026-06", 83).changes.length, 2);
  // The same amount is no change
  assert.deepEqual(addPast(today, "2026-06", 98), today);
});
