import type { Contract, MonthlyExpense } from "../shared/types.ts";
import { monthOf } from "./dates.ts";
import { courseOf, type LoanContract, type LoanPayment } from "./loans.ts";
import { amountIn, changeFrom, type Prices } from "./prices.ts";

/** Rows are replaced, never changed, so a schedule stays true as long as its row exists */
const cache = new WeakMap<object, Map<string, LoanPayment>>();

const scheduleOf = (r: Contract): Map<string, LoanPayment> | null => {
  if (!("loan" in r) || !r.loan?.repayment) return null;
  let found = cache.get(r);
  if (!found) cache.set(r, (found = courseOf(r as LoanContract, new Date()).payments));
  return found;
};

/** Does the amount of this month follow from the debt instead of being entered? */
export const isCalculated = (r: Contract, key: string): boolean =>
  !!scheduleOf(r) && (scheduleOf(r)!.has(key) || key > (r as LoanContract).loan.balance_date.slice(0, 7));

/** What a contract costs in a month (YYYY-MM): as entered, or repayment plus interest of a credit line */
export const costIn = (r: Contract, key: string): number =>
  isCalculated(r, key) ? (scheduleOf(r)!.get(key)?.total ?? 0) : amountIn(r, key);

/** The amounts as entered ones, for when the loan is no longer calculated: past months keep what they had */
export const asEntered = (r: MonthlyExpense, today: Date): Prices => {
  let prices: Prices = { amount: r.amount, changes: r.changes };
  for (const [key, payment] of scheduleOf(r) ?? []) if (key <= monthOf(today)) prices = changeFrom(prices, key, payment.total);
  return prices;
};
