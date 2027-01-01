import assert from "node:assert/strict";
import { it } from "node:test";
import { chainOf, paymentSums } from "../src/lib/payment.ts";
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

it("sums up what runs over each method", () => {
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
  const of = (key: string) => Object.fromEntries(paymentSums(data, key).map((s) => [s.method?.id ?? "-", [s.charged, s.average, s.contracts.length]]));
  assert.deepEqual(of("2026-03"), { account: [1020, 1025, 3], card: [20, 25, 2], paypal: [20, 15, 1], "-": [20, 20, 1] });
  // The yearly contract is charged in full when it is due
  assert.deepEqual(of("2026-04").card, [135, 25, 2]);
  // Single purchases count in their month, not in the average
  assert.deepEqual([of("2026-02").card, of("2026-02").account, of("2026-02")["-"]], [[95, 55, 3], [1095, 1055, 4], [28, 20, 1]]);
  const off = { ...data, household: { ...data.household, variable_enabled: false } };
  assert.equal(paymentSums(off, "2026-02").find((s) => s.method?.id === "card")!.charged, 45);
  // Most important first, the unassigned last
  assert.deepEqual(paymentSums(data, "2026-03").map((s) => s.method?.id ?? "-"), ["account", "card", "paypal", "-"]);
});
