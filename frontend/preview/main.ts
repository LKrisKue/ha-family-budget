/* Panel without Home Assistant, with invented data. ?fresh = first start, ?denied, ?three = three people, ?dark */
import "../src/panel/index.ts";
import "../src/card/index.ts";
import { monthOf, shiftMonth } from "../src/lib/dates.ts";
import type { Budget, BudgetEvent, Collection, HomeAssistant, Income, Row, Settlement } from "../src/shared/types.ts";

const query = new URLSearchParams(location.search);
const month = monthOf(new Date());
const inDays = (n: number) => {
  const d = new Date(Date.now() + n * 86_400_000);
  return `${monthOf(d)}-${String(d.getDate()).padStart(2, "0")}`;
};
const contract = { changes: [], specials: [], valid_from: null, valid_until: null, notice_period_days: null, renewal_date: null, created_at: null };
const names = query.has("three") ? ["Alex", "Robin", "Kim"] : ["Alex", "Robin"];

const demo: Budget = {
  household: { name: "Haushalt Muster", mode: "accrual", variable_enabled: true },
  people: names.map((name, i) => ({ id: `p${i}`, name, color: i })),
  expense_categories: [{ id: "c1", name: "Wohnen", is_savings: false, limit: null }, { id: "c2", name: "Sparen", is_savings: true, limit: null }],
  income_categories: [{ id: "i1", name: "Gehalt" }],
  payment_methods: [],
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

if (query.has("year")) {
  // A whole year with some movement, for the statistics
  const categories = ["Lebensmittel", "Fahrzeuge", "Freizeit & Urlaub", "Telekommunikation", "Kinder"];
  demo.expense_categories.push(...categories.map((name, i) => ({ id: `x${i}`, name, is_savings: false, limit: null })));
  const places = ["Markt", "Bäcker", "Drogerie", "Tankstelle", "Kino", "Baumarkt", "Buchladen", "Café", "Zoo", "Apotheke", "Kiosk", "Gärtnerei", "Museum"];
  const year = month.slice(0, 4);
  demo.income = [];
  demo.variable_expenses = [];
  for (let m = 1; m <= 12; m++) {
    const key = `${year}-${String(m).padStart(2, "0")}`;
    names.forEach((_, i) => demo.income.push({ id: `${key}${i}`, person_id: `p${i}`, category_id: "i1", month: `${key}-01`, amount: 2000 - i * 400 + (m === 11 ? 900 : 0) }));
    for (let n = 0; n < 26; n++) {
      demo.variable_expenses.push({ id: `${key}v${n}`, category_id: `x${(n * n) % 5}`, person_id: `p${n % names.length}`, kind: n % 6 ? "shared" : "own", amount: 12 + ((n * 37 + m * 53) % 70), date: `${key}-${String(n + 1).padStart(2, "0")}`, note: null, place: n % 9 ? places[(n * m) % 13] : null, created_at: null });
    }
  }
}

if (query.has("loans")) {
  // A loan that shrinks, and a credit line whose repayments are drawn again
  const ago = (months: number, day = 1) => `${shiftMonth(month, -months)}-${String(day).padStart(2, "0")}`;
  const rate = { ...contract, category_id: "c1", person_id: "p0", kind: "shared" as const };
  demo.monthly_expenses.push(
    { ...rate, id: "l1", description: "Autokredit", amount: 210, loan: { type: "installment", balance: 9000, balance_date: ago(14), interest: { amount: 4.99, changes: [] }, payment_day: 1, limit: null, bookings: [] } },
    { ...rate, id: "l2", description: "Rahmenkredit", amount: 150, loan: { type: "credit_line", balance: 3000, balance_date: ago(13), interest: { amount: 7.99, changes: [] }, payment_day: 1, limit: 5000,
      bookings: [9, 6, 3].map((n) => ({ id: `d${n}`, type: "draw", date: ago(n, 12), amount: 600, note: n === 3 ? "Werkstatt" : null })) } }
  );
  demo.monthly_expenses[0].specials = [{ id: "s", date: `${month}-01`, amount: 184.3, note: "Nachzahlung Nebenkosten" }];
  demo.expense_categories.push({ id: "c3", name: "Lebensmittel", is_savings: false, limit: 600 }, { id: "c4", name: "Restaurants", is_savings: false, limit: 120 });
  demo.variable_expenses.push(
    { id: "v2", category_id: "c3", person_id: "p0", kind: "shared", amount: 412.5, date: `${month}-01`, note: null, place: "Markt", created_at: null },
    { id: "v3", category_id: "c4", person_id: "p1", kind: "shared", amount: 143, date: `${month}-01`, note: null, place: null, created_at: null }
  );
}

let send: (event: BudgetEvent) => void = () => {};
/** What the integration would answer, without its checks */
let current = query.has("fresh") ? empty : demo;
const change = (collection: Collection, upsert: Row<Collection>[], gone: string[] = []): void => {
  const others = (current[collection] as Row<Collection>[]).filter((r) => !gone.includes(r.id) && !upsert.some((u) => u.id === r.id));
  current = { ...current, [collection]: [...others, ...upsert] };
  send({ type: "change", collection, upsert, delete: gone });
};
const commands: Record<string, (m: any) => unknown> = {
  save: ({ collection, item }) => {
    if (query.has("fail")) throw { message: "Die Kategorie gibt es nicht mehr" };
    // Like the integration: fields that are left out stay as they are
    const old = (current[collection as Collection] as { id: string }[]).find((r) => r.id === item.id);
    const row = { created_at: new Date().toISOString(), specials: [], ...old, ...item, id: item.id ?? crypto.randomUUID() };
    change(collection, [row]);
    return row;
  },
  delete: ({ collection, item_id }) => change(collection, [], [item_id]),
  assign_payment: ({ item_ids, method_id }) => {
    for (const c of ["monthly_expenses", "periodic_expenses", "variable_expenses"] as const) {
      change(c, (current[c] as Row<typeof c>[]).filter((r) => item_ids.includes(r.id)).map((r) => ({ ...r, payment_method_id: method_id })));
    }
  },
  income: ({ entries }: { entries: Omit<Income, "id">[] }) =>
    change("income", entries.map((e) => ({ ...e, id: `${e.person_id} ${e.category_id} ${e.month}` })), current.income.filter((r) => entries.some((e) => e.month === r.month && e.person_id === r.person_id)).map((r) => r.id)),
  household: ({ type: _, ...fields }) => {
    current = { ...current, household: { ...current.household, ...fields } };
    send({ type: "household", household: current.household });
  },
  "master/save": ({ collection, item }: { collection: Collection; item: { id?: string } }) => {
    const old = (current[collection] as { id: string }[]).find((r) => r.id === item.id);
    change(collection, [{ ...(collection === "payment_methods" ? { via: null, person_id: null } : { color: 2 }), ...old, ...item, id: item.id ?? crypto.randomUUID() } as Row<Collection>]);
  },
  "master/delete": ({ collection, item_id, target_id }) => {
    if (target_id) {
      for (const c of ["monthly_expenses", "periodic_expenses", "variable_expenses"] as const) {
        change(c, (current[c] as Row<typeof c>[]).filter((r) => r.category_id === item_id).map((r) => ({ ...r, category_id: target_id })));
      }
    }
    change(collection, [], [item_id]);
  },
  settle: ({ month, part, amount, payer_id, recipient_id }) =>
    change("monthly_settlements", [{ id: part + month, month, part, amount, payer_id, recipient_id, note: null, settled_at: new Date().toISOString() } as Settlement]),
  unsettle: ({ month, part }) =>
    change("monthly_settlements", [], current.monthly_settlements.filter((s) => s.month === month && s.part === part).map((s) => s.id)),
};
const hass: HomeAssistant = {
  language: query.has("en") ? "en" : "de",
  config: { currency: "EUR" },
  themes: { darkMode: query.has("dark") },
  connection: {
    async subscribeMessage(callback) {
      if (query.has("denied")) throw { code: "unauthorized", message: "" };
      send = callback as typeof send;
      setTimeout(() => send({ type: "snapshot", data: current }));
      return () => {};
    },
  },
  async callWS<T>(message: Record<string, unknown>) {
    const command = commands[String(message.type).replace("family_budget/", "")];
    if (command) return command(message) as T;
    const backup = message.backup as Budget | undefined;
    if (backup && !Array.isArray(backup.people)) throw { message: "Die Datei ist keine Sicherung der Haushaltsrechnung." };
    if (!message.dry_run) send({ type: "snapshot", data: (current = backup ?? demo) });
    const counts = backup && Object.fromEntries(Object.entries(empty).filter(([k]) => k !== "household").map(([k]) => [k, (backup[k as keyof Budget] as unknown[]).length]));
    return { counts, people: backup?.people.map((p) => p.name), first_month: month, last_month: month } as T;
  },
};
let reminders = { recipients: [] as string[], days: 14 };
commands.reminders = () => ({ ...reminders, options: ["Handy Alex", "Handy Robin"].map((name, i) => ({ action: `notify.p${i}`, name })) });
commands["reminders/set"] = ({ recipients, days }) => void (reminders = { recipients, days });
commands["reminders/test"] = () => undefined;

const panel = document.createElement("family-budget-panel") as HTMLElement & { hass?: HomeAssistant; narrow?: boolean };
panel.hass = hass;
panel.narrow = innerWidth < 870;
if (query.has("card")) {
  const card = document.createElement("family-budget-card") as HTMLElement & { hass?: HomeAssistant; setConfig(c: object): void };
  card.setConfig({ type: "custom:family-budget-card" });
  card.hass = hass;
  card.style.cssText = "max-width:420px;margin:16px auto;background:var(--card-background-color)";
  document.body.append(card);
} else document.body.append(panel);
