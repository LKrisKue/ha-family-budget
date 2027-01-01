import assert from "node:assert/strict";
import { it } from "node:test";
import { categoriesByUse, categoryProgress, groupByDay, placesByUse } from "../src/lib/bookings.ts";
import { status } from "../src/lib/calculations.ts";
import { lastDayOf } from "../src/lib/dates.ts";
import { createFormat, parseAmount } from "../src/lib/format.ts";
import { incomeEntries } from "../src/lib/income.ts";
import type { Budget, VariableExpense } from "../src/shared/types.ts";

const booking = (date: string, category_id: string, amount: number, place: string | null = null, created_at = ""): VariableExpense => ({
  id: date + category_id + amount, date, category_id, amount, place, created_at, person_id: "a", kind: "shared", note: null,
});

it("reads amounts in any notation", () => {
  const cases: [string, number][] = [
    ["1.670,00", 1670], ["1,670.00", 1670], ["1'670", 1670], ["1.670", 1670], ["12,5", 12.5], ["12.50 €", 12.5],
    [",99", 0.99], ["1.234.567,89", 1234567.89], ["7", 7], ["", 0], ["abc", 0], ["12,", 12],
  ];
  for (const [text, amount] of cases) assert.equal(parseAmount(text), amount, text);
});

it("reads back every amount it shows in a field", () => {
  for (const language of ["de", "en", "fr", "de-CH"]) {
    const format = createFormat(language, "EUR");
    for (const n of [0, 0.05, 12.5, 999.99, 1670, 1234567.89]) assert.equal(parseAmount(format.decimal(n)), n, `${language} ${n}`);
  }
});

it("sorts categories and places by use", () => {
  const list = [booking("2026-01-01", "b", 1, "Markt"), booking("2026-01-02", "b", 1, "Markt"), booking("2026-01-02", "c", 1, "Bäcker")];
  const categories = ["a", "b", "c"].map((id) => ({ id, name: id, is_savings: false, limit: null }));
  assert.deepEqual(categoriesByUse(categories, list).map((c) => c.id), ["b", "c", "a"]);
  assert.deepEqual(placesByUse(list), ["Markt", "Bäcker"]);
});

it("compares a category with the months before that have bookings", () => {
  const list = [booking("2026-01-05", "a", 30), booking("2025-12-05", "a", 10), booking("2025-10-05", "a", 20), booking("2025-09-05", "a", 99)];
  assert.deepEqual(categoryProgress(list, "a", "2026-01"), { spent: 30, average: 15 });
});

it("groups by day, newest first", () => {
  const days = groupByDay([booking("2026-01-01", "a", 1), booking("2026-01-02", "a", 2, null, "1"), booking("2026-01-02", "a", 3, null, "2")]);
  assert.deepEqual(days.map((d) => [d.date, d.sum, d.items.map((i) => i.amount)]), [["2026-01-02", 5, [3, 2]], ["2026-01-01", 1, [1]]]);
});

it("carries all amounts of a month over, zeros included", () => {
  const data = {
    people: [{ id: "a" }, { id: "b" }], income_categories: [{ id: "i" }],
    income: [{ id: "1", person_id: "a", category_id: "i", month: "2026-10-01", amount: 5 }],
  } as unknown as Budget;
  assert.deepEqual(incomeEntries(data, "2026-10", ["2026-11"]).map((e) => [e.person_id, e.month, e.amount]), [["a", "2026-11-01", 5], ["b", "2026-11-01", 0]]);
});

it("knows the state of a contract and the end of a month", () => {
  assert.equal(status({ valid_from: null, valid_until: "2026-09-30" }, "2026-10"), "ended");
  assert.equal(status({ valid_from: "2026-11-01", valid_until: null }, "2026-10"), "planned");
  assert.equal(status({ valid_from: null, valid_until: "2026-10-01" }, "2026-10"), "active");
  assert.equal(lastDayOf("2028-02"), "2028-02-29");
});
