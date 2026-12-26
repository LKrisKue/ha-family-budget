/* Panel without Home Assistant, with invented data. ?fresh = first start, ?denied, ?three = three people, ?dark */
import "../src/panel/index.ts";
import { monthOf } from "../src/lib/dates.ts";
import type { Budget, BudgetEvent, HomeAssistant } from "../src/shared/types.ts";

const query = new URLSearchParams(location.search);
const month = monthOf(new Date());
const inDays = (n: number) => {
  const d = new Date(Date.now() + n * 86_400_000);
  return `${monthOf(d)}-${String(d.getDate()).padStart(2, "0")}`;
};
const contract = { valid_from: null, valid_until: null, notice_period_days: null, renewal_date: null, created_at: null };
const names = query.has("three") ? ["Alex", "Robin", "Kim"] : ["Alex", "Robin"];

const demo: Budget = {
  household: { name: "Haushalt Muster", mode: "accrual", variable_enabled: true },
  people: names.map((name, i) => ({ id: `p${i}`, name, color: i })),
  expense_categories: [{ id: "c1", name: "Wohnen", is_savings: false }, { id: "c2", name: "Sparen", is_savings: true }],
  income_categories: [{ id: "i1", name: "Gehalt" }],
  monthly_expenses: [
    { ...contract, id: "m1", category_id: "c1", person_id: "p0", description: "Miete", kind: "shared", amount: 1000 },
    { ...contract, id: "m2", category_id: "c1", person_id: "p1", description: "Internet", kind: "shared", amount: 40, notice_period_days: 30, renewal_date: inDays(35) },
    { ...contract, id: "m3", category_id: "c2", person_id: "p1", description: "Sparplan", kind: "own", amount: 100 },
  ],
  periodic_expenses: [
    { ...contract, id: "q1", category_id: "c1", person_id: "p1", description: "Hausratversicherung", kind: "shared", amount: 120, interval_months: 12, due_date: inDays(9) },
  ],
  variable_expenses: [
    { id: "v1", category_id: "c1", person_id: "p1", kind: "shared", amount: 200, date: `${month}-01`, note: null, place: "Markt", created_at: null },
  ],
  income: names.map((_, i) => ({ id: `e${i}`, person_id: `p${i}`, category_id: "i1", month: `${month}-01`, amount: 2000 - i * 500 })),
  monthly_settlements: [
    { id: "s1", month: `${month}-01`, amount: 400, payer_id: "p1", recipient_id: "p0", note: null, settled_at: `${month}-02T08:00:00+00:00`, part: "base_load" },
  ],
};
const empty = Object.fromEntries(Object.entries(demo).map(([k, v]) => [k, Array.isArray(v) ? [] : v])) as unknown as Budget;

let send: (event: BudgetEvent) => void = () => {};
const hass: HomeAssistant = {
  language: query.has("en") ? "en" : "de",
  config: { currency: "EUR" },
  connection: {
    async subscribeMessage(callback) {
      if (query.has("denied")) throw { code: "unauthorized", message: "" };
      send = callback as typeof send;
      setTimeout(() => send({ type: "snapshot", data: query.has("fresh") ? empty : demo }));
      return () => {};
    },
  },
  async callWS<T>(message: Record<string, unknown>) {
    const backup = message.backup as Budget | undefined;
    if (backup && !Array.isArray(backup.people)) throw { message: "Die Datei ist keine Sicherung der Haushaltsrechnung." };
    if (!message.dry_run) send({ type: "snapshot", data: backup ?? demo });
    const counts = backup && Object.fromEntries(Object.entries(empty).filter(([k]) => k !== "household").map(([k]) => [k, (backup[k as keyof Budget] as unknown[]).length]));
    return { counts, people: backup?.people.map((p) => p.name), first_month: month, last_month: month } as T;
  },
};
const panel = document.createElement("family-budget-panel") as HTMLElement & { hass?: HomeAssistant; narrow?: boolean };
panel.hass = hass;
panel.narrow = innerWidth < 870;
document.body.append(panel);
