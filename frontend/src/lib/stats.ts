import type { Budget, Kind, Mode } from "../shared/types.ts";
import { applies, calculate, dueInMonth, specialsIn, sum, type PerPerson } from "./calculations.ts";
import { monthKey, shiftMonth } from "./dates.ts";
import { costIn } from "./cost.ts";
import { amountIn } from "./prices.ts";

export type ExpenseType = "monthly" | "periodic" | "variable";
export interface StatsFilter {
  type: ExpenseType | "";
  person: string;
  kind: Kind | "";
}

interface Share {
  type: ExpenseType;
  category_id: string;
  person_id: string;
  amount: number;
  place: string | null;
}

/** Everything that counts in a month and fits the filter. Periodic expenses follow the given mode. */
const sharesOf = (data: Budget, key: string, filter: StatsFilter, mode: Mode): Share[] => {
  const result: Share[] = [];
  const add = (type: ExpenseType, r: { category_id: string; person_id: string; kind: Kind }, amount: number, place: string | null = null) => {
    if (filter.type && filter.type !== type) return;
    if ((filter.person && r.person_id !== filter.person) || (filter.kind && r.kind !== filter.kind)) return;
    if (amount) result.push({ type, category_id: r.category_id, person_id: r.person_id, amount, place });
  };
  for (const r of data.monthly_expenses) add("monthly", r, (applies(r, key) ? costIn(r, key) : 0) + specialsIn(r, key));
  for (const r of data.periodic_expenses) {
    add("periodic", r, specialsIn(r, key));
    if (applies(r, key)) add("periodic", r, mode === "accrual" ? amountIn(r, key) / r.interval_months : dueInMonth(r, key) ? amountIn(r, key) : 0);
  }
  if (data.household.variable_enabled) {
    for (const r of data.variable_expenses) if (r.date.slice(0, 7) === key) add("variable", r, r.amount, r.place);
  }
  return result;
};

/** One bar: a total, split by person */
export interface Bar {
  id: string;
  name: string;
  total: number;
  people: PerPerson;
}

const collect = (shares: Share[], idOf: (s: Share) => string, nameOf: (id: string) => string): Bar[] => {
  const bars = new Map<string, Bar>();
  for (const s of shares) {
    const id = idOf(s);
    const bar = bars.get(id) ?? { id, name: nameOf(id), total: 0, people: {} };
    bar.total += s.amount;
    bar.people[s.person_id] = (bar.people[s.person_id] ?? 0) + s.amount;
    bars.set(id, bar);
  }
  return [...bars.values()].filter((b) => b.total > 0.004).sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
};

/** What a month cost by category id, periodic expenses with their monthly share */
export const spentByCategory = (data: Budget, key: string): Map<string, number> => {
  const result = new Map<string, number>();
  for (const s of sharesOf(data, key, { type: "", person: "", kind: "" }, "accrual")) result.set(s.category_id, (result.get(s.category_id) ?? 0) + s.amount);
  return result;
};

export interface CategoryBar extends Bar {
  /** Mean of the three months before */
  average: number;
  /** Where most of it comes from */
  mainType: ExpenseType;
}

/** Expenses per category. Periodic expenses always count with their monthly share, so that months are comparable. */
export const byCategory = (data: Budget, key: string, filter: StatsFilter): CategoryBar[] => {
  const names = new Map(data.expense_categories.map((c) => [c.id, c.name]));
  const shares = sharesOf(data, key, filter, "accrual");
  const before = [1, 2, 3].flatMap((n) => sharesOf(data, shiftMonth(key, -n), filter, "accrual"));
  const of = (list: Share[], id: string, type?: ExpenseType) =>
    list.reduce((a, s) => (s.category_id === id && (!type || s.type === type) ? a + s.amount : a), 0);
  return collect(shares, (s) => s.category_id, (id) => names.get(id) ?? "—").map((bar) => ({
    ...bar,
    average: of(before, bar.id) / 3,
    mainType: (["monthly", "periodic", "variable"] as const).reduce((a, b) => (of(shares, bar.id, b) > of(shares, bar.id, a) ? b : a)),
  }));
};

const MAX_PLACES = 10;

/** Variable expenses per place: the largest ones, the rest folded together. Texts come from the caller. */
export const byPlace = (data: Budget, key: string, filter: StatsFilter, unnamed: string, others: string): Bar[] => {
  const shares = sharesOf(data, key, filter, "accrual").filter((s) => s.type === "variable");
  const bars = collect(shares, (s) => s.place ?? "", (id) => id || unnamed);
  if (bars.length <= MAX_PLACES + 1) return bars;
  const rest: Bar = { id: "\u0000others", name: others, total: 0, people: {} };
  for (const bar of bars.slice(MAX_PLACES)) {
    rest.total += bar.total;
    for (const [id, amount] of Object.entries(bar.people)) rest.people[id] = (rest.people[id] ?? 0) + amount;
  }
  return [...bars.slice(0, MAX_PLACES), rest];
};

export const SERIES = ["monthly", "periodic", "variable", "savings"] as const;
export type Series = (typeof SERIES)[number];
export type YearMonth = { key: string; income: number | null } & Record<Series, number>;

/** The twelve months of a year, in the household's mode. Income only fits the whole household, so a filter hides it. */
export const yearTrend = (data: Budget, year: number, filter: StatsFilter): YearMonth[] => {
  const savings = new Set(data.expense_categories.filter((c) => c.is_savings).map((c) => c.id));
  const filtered = !!(filter.type || filter.person || filter.kind);
  return Array.from({ length: 12 }, (_, i) => {
    const key = monthKey(year, i);
    const month: YearMonth = { key, income: filtered ? null : sum(calculate(data, key).income), monthly: 0, periodic: 0, variable: 0, savings: 0 };
    for (const s of sharesOf(data, key, filter, data.household.mode)) month[savings.has(s.category_id) ? "savings" : s.type] += s.amount;
    return month;
  });
};

/**
 * The months a sum for the year may cover: those up to now. Contracts already count until December, income does not,
 * so the rest of the year would only pretend a loss. A year still to come is a preview as a whole.
 */
export const elapsed = (months: YearMonth[], now: string): YearMonth[] => {
  const past = months.filter((m) => m.key <= now);
  return past.length ? past : months;
};

export const spent = (m: YearMonth): number => SERIES.reduce((a, s) => a + m[s], 0);

/** Round steps for a value axis from 0 to at least max */
export const axisTicks = (max: number, count = 4): number[] => {
  if (max <= 0) return [0];
  const raw = max / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((f) => f * power).find((s) => s >= raw)!;
  return Array.from({ length: Math.ceil(max / step - 1e-9) + 1 }, (_, i) => i * step);
};
