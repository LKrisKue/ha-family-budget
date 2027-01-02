import type { Budget, Contract, PaymentMethod, PeriodicExpense, VariableExpense } from "../shared/types.ts";
import { dueInMonth, specialsIn } from "./calculations.ts";
import { costIn } from "./cost.ts";
import { applies } from "./prices.ts";

/** The method itself and everything it is charged to in turn, e.g. PayPal → credit card → account */
export const chainOf = (methods: PaymentMethod[], id: string | null | undefined): string[] => {
  const chain: string[] = [];
  for (let m = methods.find((x) => x.id === id); m && !chain.includes(m.id); ) {
    chain.push(m.id);
    const next: string | null = m.via;
    m = methods.find((x) => x.id === next);
  }
  return chain;
};

/** Is the expense paid with the method, directly or through another one? */
export const paidWith = (methods: PaymentMethod[], r: Contract | VariableExpense, id: string): boolean => chainOf(methods, r.payment_method_id).includes(id);

export const contractsOf = (data: Budget): Contract[] => [...data.monthly_expenses, ...data.periodic_expenses];

const isPeriodic = (r: Contract): r is PeriodicExpense => "interval_months" in r;

/** What is really charged in the month: a yearly contract with its full amount when it is due */
export const chargedIn = (r: Contract, key: string): number =>
  (applies(r, key) && (!isPeriodic(r) || dueInMonth(r, key)) ? costIn(r, key) : 0) + specialsIn(r, key);

/** Its usual share of a month */
export const averageIn = (r: Contract, key: string): number => (applies(r, key) ? costIn(r, key) / (isPeriodic(r) ? r.interval_months : 1) : 0);

export type Expense = Contract | VariableExpense;

export const bookingsIn = (data: Budget, key: string): VariableExpense[] =>
  data.household.variable_enabled ? data.variable_expenses.filter((r) => r.date.startsWith(key)) : [];

export interface AccountItem {
  entry: Expense;
  amount: number;
  /** Set when it took a further method to get here, e.g. PayPal on a credit card */
  through: PaymentMethod | null;
}

/** What is paid straight from an account (method null), or over one card or service charged to it */
export interface AccountGroup {
  method: PaymentMethod | null;
  total: number;
  items: AccountItem[];
}

/** Where the money finally comes from */
export interface Account {
  method: PaymentMethod;
  total: number;
  groups: AccountGroup[];
}

export type ExpenseKind = "fixed" | "variable";

/** What was spent in a month by account, on request only contracts or only purchases. Every expense is in exactly one group, so the sums add up. */
export function accountsIn(data: Budget, key: string, only?: ExpenseKind): { accounts: Account[]; assigned: number; unassigned: number } {
  const methods = data.payment_methods;
  const spent: [Expense, number][] = [
    ...(only === "variable" ? [] : contractsOf(data)).map((r): [Expense, number] => [r, chargedIn(r, key)]),
    ...(only === "fixed" ? [] : bookingsIn(data, key)).map((r): [Expense, number] => [r, r.amount]),
  ];
  const accounts = new Map<string, Account>();
  let unassigned = 0;
  for (const [entry, amount] of spent) {
    if (Math.abs(amount) < 0.005) continue;
    const chain = chainOf(methods, entry.payment_method_id).map((id) => methods.find((m) => m.id === id)!);
    if (!chain.length) {
      unassigned += amount;
      continue;
    }
    const root = chain.at(-1)!;
    const method = chain.at(-2) ?? null;
    const account = accounts.get(root.id) ?? { method: root, total: 0, groups: [] };
    accounts.set(root.id, account);
    let group = account.groups.find((g) => g.method === method);
    if (!group) account.groups.push((group = { method, total: 0, items: [] }));
    account.total += amount;
    group.total += amount;
    group.items.push({ entry, amount, through: chain.length > 2 ? chain[0] : null });
  }
  const list = [...accounts.values()].sort((a, b) => b.total - a.total);
  for (const account of list) {
    // Straight from the account first, then by size
    account.groups.sort((a, b) => Number(!!a.method) - Number(!!b.method) || b.total - a.total);
    for (const group of account.groups) group.items.sort((a, b) => b.amount - a.amount);
  }
  return { accounts: list, assigned: list.reduce((a, x) => a + x.total, 0), unassigned };
}
