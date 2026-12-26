import assert from "node:assert/strict";
import { it } from "node:test";
import { BudgetStore } from "../src/shared/store.ts";
import type { Budget, BudgetEvent, HomeAssistant } from "../src/shared/types.ts";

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
