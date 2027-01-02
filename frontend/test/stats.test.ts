import assert from "node:assert/strict";
import { it } from "node:test";
import { csvRows, toCsv } from "../src/lib/csv.ts";
import { axisTicks, byCategory, byPlace, elapsed, spent, yearTrend, type StatsFilter } from "../src/lib/stats.ts";
import type { Budget, MonthlyExpense, VariableExpense } from "../src/shared/types.ts";

const contract = (o: Partial<MonthlyExpense>): MonthlyExpense => ({
  id: "m", category_id: "k", person_id: "a", description: "M", kind: "shared", amount: 0, changes: [], specials: [], valid_from: null,
  valid_until: null, notice_period_days: null, renewal_date: null, created_at: null, ...o,
});
const booking = (date: string, amount: number, o: Partial<VariableExpense> = {}): VariableExpense => ({
  id: date + amount, category_id: "k", person_id: "b", kind: "own", amount, date, note: null, place: null, created_at: null, ...o,
});
const data: Budget = {
  household: { name: "", mode: "cash", variable_enabled: true },
  people: [{ id: "a", name: "A", color: 0 }, { id: "b", name: "B", color: 1 }],
  expense_categories: [{ id: "k", name: "Essen; Trinken", is_savings: false, limit: null }, { id: "s", name: "Sparen", is_savings: true, limit: null }],
  income_categories: [{ id: "i", name: "Gehalt" }],
  payment_methods: [{ id: "pay", name: "Karte", via: null, person_id: null }],
  monthly_expenses: [contract({ amount: 100 }), contract({ id: "n", category_id: "s", amount: 50, valid_from: "2026-10-01" })],
  periodic_expenses: [{ ...contract({ id: "p", amount: 120, person_id: "b" }), interval_months: 12, due_date: "2026-03-31" }],
  variable_expenses: [booking("2026-10-05", 30, { place: "Markt" }), booking("2026-09-05", 60)],
  income: [{ id: "1", person_id: "a", category_id: "i", month: "2026-10-01", amount: 1000.5 }],
  monthly_settlements: [],
};
const all: StatsFilter = { type: "", person: "", kind: "" };

it("sums up categories by person and compares with the months before", () => {
  const [food, savings] = byCategory(data, "2026-10", all);
  assert.deepEqual([food.total, food.people, food.average, food.mainType], [140, { a: 100, b: 40 }, 130, "monthly"]);
  assert.deepEqual([savings.name, savings.total, savings.average], ["Sparen", 50, 0]);
});

it("filters by type, person and kind", () => {
  const total = (f: Partial<StatsFilter>) => byCategory(data, "2026-10", { ...all, ...f }).reduce((a, b) => a + b.total, 0);
  assert.deepEqual([total({}), total({ type: "variable" }), total({ person: "a" }), total({ kind: "own" })], [190, 30, 150, 30]);
  assert.equal(byCategory({ ...data, household: { ...data.household, variable_enabled: false } }, "2026-10", { ...all, type: "variable" }).length, 0);
});

it("shows the year in the household's mode", () => {
  const year = yearTrend(data, 2026, all);
  assert.deepEqual([year[2].periodic, year[3].periodic], [120, 0]);
  assert.deepEqual([year[9].income, year[9].savings, spent(year[9])], [1000.5, 50, 180]);
  assert.equal(yearTrend(data, 2026, { ...all, person: "a" })[9].income, null);
  // Sums for the year stop at the running month
  assert.deepEqual(["2026-02", "2027-01", "2025-12"].map((now) => elapsed(year, now).length), [2, 12, 12]);
});

it("folds small places together without losing money", () => {
  const many = Array.from({ length: 15 }, (_, i) => booking("2026-10-01", i + 1, { place: `Ort ${i}` }));
  const bars = byPlace({ ...data, variable_expenses: many }, "2026-10", all, "ohne", "Weitere");
  assert.equal(bars.length, 11);
  assert.deepEqual([bars[0].total, bars[10].name, bars[10].total], [15, "Weitere", 15]);
  assert.equal(byPlace(data, "2026-09", all, "ohne", "Weitere")[0].name, "ohne");
});

it("chooses round axis steps that reach the maximum", () => {
  assert.deepEqual(axisTicks(3500), [0, 1000, 2000, 3000, 4000]);
  assert.deepEqual(axisTicks(0), [0]);
  for (const max of [0.3, 7, 99, 100, 1234, 87654]) {
    const ticks = axisTicks(max);
    assert.ok(ticks.at(-1)! >= max && ticks.length <= 6, `${max}: ${ticks}`);
  }
});

it("writes CSV for German and English spreadsheets", () => {
  assert.equal(toCsv([["a;b", 1.5, null], ['"x"', 2, "ü"]], true), '\uFEFF"a;b";1,5;\r\n"""x""";2;ü');
  assert.equal(toCsv([["a,b", 1.5]], false), '\uFEFF"a,b",1.5');
  const rows = csvRows(data, "expenses", (k) => k, new Date(2026, 9, 1));
  assert.equal(rows.length, 4);
  assert.ok(rows.every((r) => r.length === rows[0].length));
  assert.deepEqual(rows[3].slice(6, 9), [12, "2027-03-31", 10]);
  const paid = { ...data, periodic_expenses: data.periodic_expenses.map((r) => ({ ...r, payment_method_id: "pay" })) };
  assert.deepEqual(csvRows(paid, "expenses", (k) => k, new Date(2026, 9, 1)).map((r) => r.at(-1)), ["csv.payment", null, null, "Karte"]);
  assert.deepEqual(csvRows(data, "income", (k) => k, new Date())[1], ["2026-10", "A", "Gehalt", 1000.5]);
  assert.deepEqual(csvRows(data, "bookings", (k) => k, new Date())[1][0], "2026-09-05");
});
