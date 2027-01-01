import type { Budget, Kind, MonthlyExpense, PeriodicExpense, Person } from "../shared/types.ts";
import { addMonths, monthOf, parseDay, startOfDay, toDate } from "./dates.ts";
import { amountIn } from "./prices.ts";

// ─── Contracts and due dates ───────────────────────────────────────────────

/** Is the contract valid in the month? Empty bounds mean "unlimited". */
export const applies = (r: Pick<MonthlyExpense, "valid_from" | "valid_until">, key: string): boolean =>
  (!r.valid_from || r.valid_from.slice(0, 7) <= key) && (!r.valid_until || r.valid_until.slice(0, 7) >= key);

/** One-off payments of a contract in a month. They count even when the contract has ended: back payments come late. */
export const specialsIn = (r: Pick<MonthlyExpense, "specials">, key: string): number =>
  r.specials.reduce((a, s) => (s.date.slice(0, 7) === key ? a + s.amount : a), 0);

/** Status of a contract relative to a month */
export const status = (r: Pick<MonthlyExpense, "valid_from" | "valid_until">, key: string): "active" | "ended" | "planned" => {
  if (applies(r, key)) return "active";
  return r.valid_from && r.valid_from.slice(0, 7) > key ? "planned" : "ended";
};

type Recurring = Pick<PeriodicExpense, "due_date" | "interval_months">;

export const dueInMonth = (r: Recurring, key: string): boolean => {
  const due = parseDay(r.due_date);
  const month = parseDay(`${key}-01`);
  return ((month.year - due.year) * 12 + month.month - due.month) % r.interval_months === 0;
};

/** First due date on or after the reference day. Always counted from the original date, so the 31st stays the 31st. */
export const nextDueDate = (r: Recurring, since: Date): Date => {
  const start = parseDay(r.due_date);
  const from = startOfDay(since);
  const elapsed = (from.getFullYear() - start.year) * 12 + from.getMonth() - start.month;
  let n = Math.floor(elapsed / r.interval_months);
  while (addMonths(start, n * r.interval_months) < from) n++;
  return addMonths(start, n * r.interval_months);
};

type Cancellable = Pick<MonthlyExpense, "notice_period_days" | "renewal_date" | "valid_until"> & Partial<Recurring>;

/**
 * Until when must it be cancelled? Counted back from the renewal date (repeated every year);
 * without one, periodic expenses use the next due date.
 * The reminders use the same rules in Python: custom_components/family_budget/logic/deadlines.py
 */
export const cancellationDeadline = (r: Cancellable, since: Date): { deadline: Date; renewal: Date } | null => {
  if (!r.notice_period_days) return null;
  let renewal: Date;
  if (r.renewal_date) {
    const first = addMonths(parseDay(r.renewal_date), 0);
    renewal =
      first >= startOfDay(since) ? first : nextDueDate({ due_date: r.renewal_date, interval_months: 12 }, since);
  } else if (r.interval_months && r.due_date) {
    renewal = nextDueDate({ due_date: r.due_date, interval_months: r.interval_months }, since);
  } else return null;
  // Already ends before it would renew: nothing left to cancel
  if (r.valid_until && toDate(r.valid_until) <= renewal) return null;
  const deadline = new Date(renewal);
  deadline.setDate(deadline.getDate() - r.notice_period_days);
  return { deadline, renewal };
};

// ─── Month ─────────────────────────────────────────────────────────────────

/** Amount per person id */
export type PerPerson = Record<string, number>;

export interface Settling {
  /** What everybody paid */
  actual: PerPerson;
  /** What everybody should bear according to their income */
  target: PerPerson;
  /** target − actual: positive pays, negative receives */
  balance: PerPerson;
  total: number;
}

export interface MonthResult {
  income: PerPerson;
  /** Share of the income, 0–1 */
  share: PerPerson;
  totalIncome: number;
  ownFixed: PerPerson;
  ownPeriodic: PerPerson;
  ownVariable: PerPerson;
  sharedFixed: PerPerson;
  sharedPeriodic: PerPerson;
  sharedVariable: PerPerson;
  savings: PerPerson;
  /** Monthly share of all periodic expenses, whatever the mode */
  provision: PerPerson;
  /** Fixed and periodic costs */
  baseLoad: Settling;
  /** Variable expenses, settled separately */
  consumption: Settling;
  expenses: PerPerson;
  budget: PerPerson;
}

export const sum = (values: PerPerson): number => Object.values(values).reduce((a, b) => a + b, 0);

export function calculate(data: Budget, key: string): MonthResult {
  const { people, household } = data;
  const savingsIds = new Set(data.expense_categories.filter((c) => c.is_savings).map((c) => c.id));
  const zeros = (): PerPerson => Object.fromEntries(people.map((p) => [p.id, 0]));
  const map = (fn: (id: string) => number): PerPerson => Object.fromEntries(people.map((p) => [p.id, fn(p.id)]));

  const income = zeros();
  const savings = zeros();
  const provision = zeros();
  const fixed = { own: zeros(), shared: zeros() };
  const periodic = { own: zeros(), shared: zeros() };
  const variable = { own: zeros(), shared: zeros() };

  const book = (
    target: Record<Kind, PerPerson>,
    r: { category_id: string; person_id: string; kind: Kind },
    amount: number
  ): void => {
    (savingsIds.has(r.category_id) ? savings : target[r.kind])[r.person_id] += amount;
  };

  for (const r of data.income) if (r.month.slice(0, 7) === key) income[r.person_id] += r.amount;
  for (const r of data.monthly_expenses) book(fixed, r, (applies(r, key) ? amountIn(r, key) : 0) + specialsIn(r, key));
  for (const r of data.periodic_expenses) {
    book(periodic, r, specialsIn(r, key));
    if (!applies(r, key)) continue;
    const amount = amountIn(r, key);
    const rate = amount / r.interval_months;
    provision[r.person_id] += rate;
    book(periodic, r, household.mode === "accrual" ? rate : dueInMonth(r, key) ? amount : 0);
  }
  if (household.variable_enabled) {
    for (const r of data.variable_expenses) if (r.date.slice(0, 7) === key) book(variable, r, r.amount);
  }

  const totalIncome = sum(income);
  const share = map((id) => (totalIncome ? income[id] / totalIncome : 0));
  const settle = (actual: PerPerson): Settling => {
    const total = sum(actual);
    // Without any income there is nothing to split by: everybody bears what they paid, so no cost disappears
    const target = map((id) => (totalIncome ? total * share[id] : actual[id]));
    return { actual, target, total, balance: map((id) => target[id] - actual[id]) };
  };
  const baseLoad = settle(map((id) => fixed.shared[id] + periodic.shared[id]));
  const consumption = settle(variable.shared);

  // What somebody really bears: own costs, savings and their fair part of the shared costs
  const expenses = map(
    (id) =>
      fixed.own[id] + periodic.own[id] + variable.own[id] + savings[id] + baseLoad.target[id] + consumption.target[id]
  );
  return {
    income,
    share,
    totalIncome,
    ownFixed: fixed.own,
    ownPeriodic: periodic.own,
    ownVariable: variable.own,
    sharedFixed: fixed.shared,
    sharedPeriodic: periodic.shared,
    sharedVariable: variable.shared,
    savings,
    provision,
    baseLoad,
    consumption,
    expenses,
    budget: map((id) => income[id] - expenses[id]),
  };
}

// ─── Transfers ─────────────────────────────────────────────────────────────

export interface Transfer {
  from: Person;
  to: Person;
  amount: number;
}

/** Who pays whom, for any number of people. Works in whole cents; the largest amounts are matched first. */
export function transfers(people: Person[], balance: PerPerson): Transfer[] {
  const open = people.map((person) => ({ person, cents: Math.round(balance[person.id] * 100) }));
  const debtors = open.filter((o) => o.cents > 0).sort((a, b) => b.cents - a.cents);
  const creditors = open.filter((o) => o.cents < 0).sort((a, b) => a.cents - b.cents);
  const result: Transfer[] = [];
  let c = 0;
  for (const debtor of debtors) {
    while (debtor.cents > 0 && c < creditors.length) {
      const creditor = creditors[c];
      const cents = Math.min(debtor.cents, -creditor.cents);
      result.push({ from: debtor.person, to: creditor.person, amount: cents / 100 });
      debtor.cents -= cents;
      creditor.cents += cents;
      if (creditor.cents === 0) c++;
    }
  }
  return result;
}

export const addUp = (a: PerPerson, b: PerPerson): PerPerson =>
  Object.fromEntries(Object.keys(a).map((id) => [id, a[id] + b[id]]));

// ─── What is coming up ─────────────────────────────────────────────────────

export const upcomingPayments = (data: Budget, today: Date, days = 14) =>
  data.periodic_expenses
    .map((expense) => ({ expense, date: nextDueDate(expense, today) }))
    .map((p) => ({ ...p, amount: amountIn(p.expense, monthOf(p.date)) }))
    .filter(({ expense, date }) => applies(expense, monthOf(date)))
    .filter(({ date }) => date <= new Date(today.getFullYear(), today.getMonth(), today.getDate() + days))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

export const upcomingDeadlines = (data: Budget, today: Date, days = 60) => {
  const from = startOfDay(today);
  const until = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
  return [...data.monthly_expenses, ...data.periodic_expenses]
    .flatMap((expense) => {
      const found = cancellationDeadline(expense, today);
      return found && found.deadline >= from && found.deadline <= until ? [{ expense, ...found }] : [];
    })
    .sort((a, b) => a.deadline.getTime() - b.deadline.getTime());
};
