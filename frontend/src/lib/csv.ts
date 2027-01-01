import type { Budget } from "../shared/types.ts";
import { nextDueDate } from "./calculations.ts";
import { isoDay, monthOf } from "./dates.ts";
import { costIn } from "./cost.ts";

type Cell = string | number | null;

/** For spreadsheets in the given language: German ones expect semicolons and a decimal comma. The BOM keeps umlauts intact. */
export const toCsv = (rows: Cell[][], german: boolean): string => {
  const separator = german ? ";" : ",";
  const cell = (value: Cell): string => {
    if (value === null) return "";
    if (typeof value === "number") return german ? String(value).replace(".", ",") : String(value);
    return /[";,\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
  };
  return "\uFEFF" + rows.map((row) => row.map(cell).join(separator)).join("\r\n");
};

export type CsvKind = "expenses" | "specials" | "bookings" | "income";
type Text = (key: `csv.${string}` | `kind.${"own" | "shared"}`) => string;

export const csvRows = (data: Budget, kind: CsvKind, text: Text, today: Date): Cell[][] => {
  const name = (rows: { id: string; name: string }[], id: string) => rows.find((r) => r.id === id)?.name ?? "";
  const person = (id: string) => name(data.people, id);
  const category = (id: string) => name(data.expense_categories, id);
  const head = (...keys: string[]) => keys.map((k) => text(`csv.${k}`));
  const cents = (n: number) => Math.round(n * 100) / 100;

  if (kind === "income") {
    return [
      head("month", "person", "category", "amount"),
      ...[...data.income]
        .sort((a, b) => a.month.localeCompare(b.month))
        .map((r) => [r.month.slice(0, 7), person(r.person_id), name(data.income_categories, r.category_id), r.amount]),
    ];
  }
  if (kind === "specials") {
    return [
      head("date", "description", "category", "person", "kind", "amount", "note"),
      ...[...data.monthly_expenses, ...data.periodic_expenses]
        .flatMap((r) => r.specials.map((s) => ({ r, s })))
        .sort((a, b) => a.s.date.localeCompare(b.s.date))
        .map(({ r, s }) => [s.date, r.description, category(r.category_id), person(r.person_id), text(`kind.${r.kind}`), s.amount, s.note]),
    ];
  }
  if (kind === "bookings") {
    return [
      head("date", "category", "place", "person", "kind", "amount", "note", "payment"),
      ...[...data.variable_expenses]
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((r) => [r.date, category(r.category_id), r.place, person(r.person_id), text(`kind.${r.kind}`), r.amount, r.note, name(data.payment_methods, r.payment_method_id ?? "") || null]),
    ];
  }
  const now = (r: Budget["monthly_expenses"][number]) => costIn(r, monthOf(today));
  const common = (r: Budget["monthly_expenses"][number]) => [r.description, category(r.category_id), person(r.person_id), text(`kind.${r.kind}`), now(r)];
  // "80.00, 2026-03: 95.00"
  const prices = (r: Budget["monthly_expenses"][number]) => [r.amount.toFixed(2), ...r.changes.map((c) => `${c.from.slice(0, 7)}: ${c.amount.toFixed(2)}`)].join(", ");
  const period = (r: Budget["monthly_expenses"][number]) => [r.valid_from, r.valid_until, r.notice_period_days, r.renewal_date, r.changes.length ? prices(r) : null, name(data.payment_methods, r.payment_method_id ?? "") || null];
  return [
    head("type", "description", "category", "person", "kind", "amount", "interval", "due", "per_month", "valid_from", "valid_until", "notice", "renewal", "changes", "payment"),
    ...data.monthly_expenses.map((r) => [text("csv.monthly"), ...common(r), 1, null, now(r), ...period(r)]),
    ...data.periodic_expenses.map((r) => [
      text("csv.periodic"), ...common(r), r.interval_months, isoDay(nextDueDate(r, today)), cents(now(r) / r.interval_months), ...period(r),
    ]),
  ];
};
