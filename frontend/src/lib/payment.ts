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

export interface PaymentSum {
  /** null: contracts without a method */
  method: PaymentMethod | null;
  /** Contracts and single purchases together */
  charged: number;
  /** Of the contracts */
  average: number;
  /** Running in the month or paid in it */
  contracts: Contract[];
  /** Single purchases of the month */
  bookings: VariableExpense[];
}

const total = (rows: VariableExpense[]): number => rows.reduce((a, r) => a + r.amount, 0);

export const bookingsIn = (data: Budget, key: string): VariableExpense[] =>
  data.household.variable_enabled ? data.variable_expenses.filter((r) => r.date.startsWith(key)) : [];

/** One entry per method. Methods that others are charged to contain those, so the sums overlap on purpose. */
export function paymentSums(data: Budget, key: string): PaymentSum[] {
  const methods = data.payment_methods;
  const running = contractsOf(data).filter((r) => applies(r, key) || specialsIn(r, key));
  const sum = (method: PaymentMethod | null, contracts: Contract[], bookings: VariableExpense[]): PaymentSum => ({
    method,
    charged: contracts.reduce((a, r) => a + chargedIn(r, key), 0) + total(bookings),
    average: contracts.reduce((a, r) => a + averageIn(r, key), 0),
    contracts,
    bookings,
  });
  const bought = bookingsIn(data, key);
  const unassigned = (r: Contract | VariableExpense) => !chainOf(methods, r.payment_method_id).length;
  const open = sum(null, running.filter(unassigned), bought.filter(unassigned));
  return [
    ...methods.map((m) => sum(m, running.filter((r) => paidWith(methods, r, m.id)), bought.filter((r) => paidWith(methods, r, m.id)))).sort((a, b) => b.charged - a.charged || a.method!.name.localeCompare(b.method!.name)),
    ...(open.contracts.length || open.bookings.length ? [open] : []),
  ];
}
