import type { AmountChange, MonthlyExpense } from "../shared/types.ts";
import { shiftMonth } from "./dates.ts";

/** A contract's amounts over time */
export interface Prices {
  amount: number;
  changes: AmountChange[];
}

/** What the contract costs in a month (YYYY-MM) */
export const amountIn = (r: Prices, key: string): number =>
  r.changes.findLast((c) => c.from.slice(0, 7) <= key)?.amount ?? r.amount;

/** The amount that was in force since then, or null for the first one */
export const inForceSince = (r: Prices, key: string): string | null =>
  r.changes.findLast((c) => c.from.slice(0, 7) <= key)?.from.slice(0, 7) ?? null;

/** Changes that change nothing are dropped */
const tidy = ({ amount, changes }: Prices): Prices => ({
  amount,
  changes: changes.filter((c, i) => c.amount !== (i ? changes[i - 1].amount : amount)),
});

/** A new amount from a month on. Earlier months keep theirs, later changes stay. */
export const changeFrom = (r: Prices, key: string, amount: number): Prices => {
  const others = r.changes.filter((c) => c.from.slice(0, 7) !== key);
  return tidy({ amount: r.amount, changes: [...others, { from: `${key}-01`, amount }].sort((a, b) => a.from.localeCompare(b.from)) });
};

/** Puts the amount right that is in force in a month, for as long as it has been */
export const correctIn = (r: Prices, key: string, amount: number): Prices => {
  const since = inForceSince(r, key);
  return tidy(
    since === null
      ? { amount, changes: r.changes }
      : { amount: r.amount, changes: r.changes.map((c) => (c.from.slice(0, 7) === since ? { ...c, amount } : c)) }
  );
};

/** Enters a change after the fact: `before` applied until the month, from then on what is stored for it */
export const addPast = (r: Prices, key: string, before: number): Prices =>
  changeFrom(correctIn(r, shiftMonth(key, -1), before), key, amountIn(r, key));

export const withoutChange = (r: Prices, from: string): Prices => tidy({ amount: r.amount, changes: r.changes.filter((c) => c.from !== from) });

/** Is the contract valid in the month? Empty bounds mean "unlimited". */
export const applies = (r: Pick<MonthlyExpense, "valid_from" | "valid_until">, key: string): boolean =>
  (!r.valid_from || r.valid_from.slice(0, 7) <= key) && (!r.valid_until || r.valid_until.slice(0, 7) >= key);
