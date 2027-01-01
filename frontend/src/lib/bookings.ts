import type { ExpenseCategory, PaymentMethod, VariableExpense } from "../shared/types.ts";
import { shiftMonth } from "./dates.ts";

export const byNewest = (a: VariableExpense, b: VariableExpense): number =>
  b.date.localeCompare(a.date) || (b.created_at ?? "").localeCompare(a.created_at ?? "");

const countBy = (values: string[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return counts;
};

const RECENT = 120;

/** Often used ones first (recent bookings count), the others by name */
const byUse = <T extends { id: string; name: string }>(items: T[], bookings: VariableExpense[], field: "category_id" | "payment_method_id"): T[] => {
  const counts = countBy([...bookings].sort(byNewest).slice(0, RECENT).map((b) => b[field] ?? ""));
  return [...items].sort((a, b) => (counts.get(b.id) ?? 0) - (counts.get(a.id) ?? 0) || a.name.localeCompare(b.name));
};

export const categoriesByUse = (categories: ExpenseCategory[], bookings: VariableExpense[]): ExpenseCategory[] => byUse(categories, bookings, "category_id");

export const methodsByUse = (methods: PaymentMethod[], bookings: VariableExpense[]): PaymentMethod[] => byUse(methods, bookings, "payment_method_id");

/** Places already used, most frequent first */
export const placesByUse = (bookings: VariableExpense[]): string[] =>
  [...countBy(bookings.flatMap((b) => b.place ?? []))].sort((a, b) => b[1] - a[1]).map(([place]) => place);

/** Spent in the category this month, and the average of those of the three months before that have bookings */
export const categoryProgress = (bookings: VariableExpense[], categoryId: string, month: string) => {
  const spent = (key: string) =>
    bookings.reduce((a, b) => (b.category_id === categoryId && b.date.slice(0, 7) === key ? a + b.amount : a), 0);
  const before = [1, 2, 3].map((n) => spent(shiftMonth(month, -n))).filter((v) => v > 0);
  return { spent: spent(month), average: before.length ? before.reduce((a, b) => a + b, 0) / before.length : 0 };
};

export const groupByDay = (bookings: VariableExpense[]): { date: string; items: VariableExpense[]; sum: number }[] => {
  const days = new Map<string, VariableExpense[]>();
  for (const b of [...bookings].sort(byNewest)) days.set(b.date, [...(days.get(b.date) ?? []), b]);
  return [...days].map(([date, items]) => ({ date, items, sum: items.reduce((a, b) => a + b.amount, 0) }));
};
