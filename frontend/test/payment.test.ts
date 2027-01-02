import assert from "node:assert/strict";
import { it } from "node:test";
import { accountsIn, chainOf } from "../src/lib/payment.ts";
import type { Budget, PaymentMethod } from "../src/shared/types.ts";

const method = (id: string, via: string | null = null): PaymentMethod => ({ id, name: id, via, person_id: null });
const methods = [method("account"), method("card", "account"), method("paypal", "card")];
const contract = { category_id: "k", person_id: "a", kind: "shared", changes: [], specials: [], valid_from: null, valid_until: null, notice_period_days: null, renewal_date: null, created_at: null };

it("follows a method to where the money comes from", () => {
  assert.deepEqual(chainOf(methods, "paypal"), ["paypal", "card", "account"]);
  assert.deepEqual(chainOf(methods, null), []);
  assert.deepEqual(chainOf(methods, "gone"), []);
  // Never endless, whatever is stored
  assert.deepEqual(chainOf([method("x", "y"), method("y", "x")], "x"), ["x", "y"]);
});

it("lists every expense once, with the account it is paid from", () => {
  const data = {
    household: { name: "", mode: "accrual", variable_enabled: true },
    variable_expenses: [
      { id: "v1", date: "2026-02-10", amount: 50, category_id: "k", person_id: "a", kind: "shared", payment_method_id: "card" },
      { id: "v2", date: "2026-02-11", amount: 8, category_id: "k", person_id: "a", kind: "shared", payment_method_id: null },
    ],
    payment_methods: methods,
    monthly_expenses: [
      { ...contract, id: "rent", amount: 1000, payment_method_id: "account" },
      { ...contract, id: "film", amount: 15, payment_method_id: "paypal", specials: [{ id: "s", date: "2026-03-05", amount: 5, note: null }] },
      { ...contract, id: "gym", amount: 30, payment_method_id: "card", valid_until: "2026-02-28" },
      { ...contract, id: "phone", amount: 20, payment_method_id: null },
    ],
    periodic_expenses: [{ ...contract, id: "insurance", amount: 120, payment_method_id: "card", interval_months: 12, due_date: "2026-04-01" }],
  } as unknown as Budget;
  const of = (key: string) => {
    const r = accountsIn(data, key);
    return [r.assigned, r.unassigned, ...r.accounts.map((a) => [a.method.id, a.total, ...a.groups.map((g) => [g.method?.id ?? "direct", g.total, g.items.map((i) => i.entry.id + (i.through ? ` ${i.through.id}` : "")).join()])])];
  };
  assert.deepEqual(of("2026-03"), [1020, 20, ["account", 1020, ["direct", 1000, "rent"], ["card", 20, "film paypal"]]]);
  // The yearly contract in full when it is due, purchases in their month
  assert.deepEqual(of("2026-04")[2], ["account", 1135, ["direct", 1000, "rent"], ["card", 135, "insurance,film paypal"]]);
  assert.deepEqual(of("2026-02"), [1095, 28, ["account", 1095, ["direct", 1000, "rent"], ["card", 95, "v1,gym,film paypal"]]]);
  // Only one kind; together they are everything
  assert.deepEqual([accountsIn(data, "2026-02", "fixed"), accountsIn(data, "2026-02", "variable")].map((r) => [r.assigned, r.unassigned]), [[1045, 20], [50, 8]]);
  assert.equal(accountsIn({ ...data, household: { ...data.household, variable_enabled: false } }, "2026-02").assigned, 1045);
});
