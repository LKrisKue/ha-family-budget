import assert from "node:assert/strict";
import { it } from "node:test";
import { BudgetStore } from "../src/shared/store.ts";
import type { VariableExpense, Budget, BudgetEvent, HomeAssistant } from "../src/shared/types.ts";

const data = { people: [] } as unknown as Budget;

it("forgets everything once access is withdrawn and does not ask again", () => {
  let subscribed = 0;
  let send!: (event: BudgetEvent) => void;
  const hass = {
    connection: { subscribeMessage: async (callback: typeof send) => (subscribed++, (send = callback), () => {}) },
  } as unknown as HomeAssistant;
  const store = new BudgetStore();
  store.connect(hass);
  send({ type: "snapshot", data });
  assert.equal(store.data, data);
  send({ type: "denied" });
  assert.equal(store.data, undefined);
  assert.equal(store.denied, true);
  store.connect(hass);
  assert.equal(subscribed, 1);
});

it("shows no access when the subscription is refused", async () => {
  const hass = { connection: { subscribeMessage: () => Promise.reject({ code: "unauthorized", message: "nein" }) } };
  const store = new BudgetStore();
  store.connect(hass as unknown as HomeAssistant);
  await new Promise((r) => setTimeout(r));
  assert.equal(store.denied, true);
  assert.equal(store.fatal, undefined);
});

it("applies changes and leaves the other collections alone", () => {
  const store = new BudgetStore();
  const row = (id: string, amount: number) => ({ id, amount }) as VariableExpense;
  const start = { people: [], variable_expenses: [row("1", 1), row("2", 2)] } as unknown as Budget;
  store.handle({ type: "snapshot", data: start });
  store.handle({ type: "change", collection: "variable_expenses", upsert: [row("2", 5), row("3", 3)], delete: ["1"] });
  assert.deepEqual(store.data!.variable_expenses, [row("2", 5), row("3", 3)]);
  assert.equal(store.data!.people, start.people);
  assert.equal(start.variable_expenses.length, 2);
});

it("reports a failed change as a notice", async () => {
  const store = new BudgetStore();
  assert.equal(await store.attempt(() => Promise.reject({ message: "nein" })), false);
  assert.deepEqual(store.notice, { text: "nein", error: true });
  store.tell();
  assert.equal(store.notice, undefined);
});
