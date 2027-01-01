/** Data as stored by the integration. Field names are those of the backup file. */
export type Kind = "own" | "shared";
export type Mode = "accrual" | "cash";
export type Part = "base_load" | "consumption";

export interface Household {
  name: string;
  mode: Mode;
  variable_enabled: boolean;
}

export interface Person {
  id: string;
  name: string;
  color: number;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  is_savings: boolean;
  /** What may be spent per month */
  limit: number | null;
}

export interface IncomeCategory {
  id: string;
  name: string;
}

/** Account, card or service something is paid with */
export interface PaymentMethod {
  id: string;
  name: string;
  /** The method this one is charged to in turn, e.g. PayPal to a credit card */
  via: string | null;
  /** Whose it is */
  person_id: string | null;
}

/** From this month on (YYYY-MM-01) the contract costs this much */
export interface AmountChange {
  from: string;
  amount: number;
}

/** One-off payment of a contract, such as a back payment or penalty; a refund is negative */
export interface SpecialPayment {
  id: string;
  date: string;
  amount: number;
  note: string | null;
}

/** draw: money taken from a credit line; extra: additional repayment; balance: debt according to the bank */
export type LoanBookingType = "draw" | "extra" | "balance";

export interface LoanBooking {
  id: string;
  type: LoanBookingType;
  date: string;
  amount: number;
  note: string | null;
}

/** A share of the debt with a minimum, or without a percentage a fixed amount */
export interface LoanRepayment {
  percent: number | null;
  amount: number;
}

/** Makes a monthly expense the instalment of a loan */
export interface Loan {
  type: "installment" | "credit_line";
  /** The debt known for a day; everything later is calculated in lib/loans.ts */
  balance: number;
  balance_date: string;
  /** Percent per year, with later changes */
  interest: { amount: number; changes: AmountChange[] };
  /** Day of the month the instalment is paid */
  payment_day: number;
  /** Of a credit line */
  limit: number | null;
  /** Repayment charged apart from the interest; without it the contract's amount contains both */
  repayment?: LoanRepayment | null;
  /** Oldest first */
  bookings: LoanBooking[];
}

/** Monthly contract; dates are YYYY-MM-DD */
export interface MonthlyExpense {
  id: string;
  category_id: string;
  person_id: string;
  description: string;
  kind: Kind;
  /** The first amount. What applies in a month: amountIn() in lib/prices.ts */
  amount: number;
  /** Later amounts, oldest first */
  changes: AmountChange[];
  /** Oldest first; counted in their month, even if the contract has ended */
  specials: SpecialPayment[];
  valid_from: string | null;
  valid_until: string | null;
  notice_period_days: number | null;
  renewal_date: string | null;
  created_at: string | null;
  payment_method_id?: string | null;
  /** Left out when saving means unchanged */
  loan?: Loan | null;
}

export interface PeriodicExpense extends Omit<MonthlyExpense, "loan"> {
  interval_months: number;
  due_date: string;
}

export interface VariableExpense {
  id: string;
  category_id: string;
  person_id: string;
  kind: Kind;
  amount: number;
  date: string;
  note: string | null;
  place: string | null;
  created_at: string | null;
  payment_method_id?: string | null;
}

export interface Income {
  id: string;
  person_id: string;
  category_id: string;
  month: string;
  amount: number;
}

export interface Settlement {
  id: string;
  month: string;
  amount: number;
  payer_id: string | null;
  recipient_id: string | null;
  note: string | null;
  settled_at: string | null;
  part: Part;
}

export interface Budget {
  household: Household;
  people: Person[];
  expense_categories: ExpenseCategory[];
  income_categories: IncomeCategory[];
  payment_methods: PaymentMethod[];
  monthly_expenses: MonthlyExpense[];
  periodic_expenses: PeriodicExpense[];
  variable_expenses: VariableExpense[];
  income: Income[];
  monthly_settlements: Settlement[];
}

export type Collection = Exclude<keyof Budget, "household">;

export interface ImportSummary {
  counts: Record<Collection, number>;
  people: string[];
  first_month: string | null;
  last_month: string | null;
}

export type Row<C extends Collection> = Budget[C][number];

/** Entries with a form of their own */
export type Editable = "monthly_expenses" | "periodic_expenses" | "variable_expenses";
/** Lists everything else refers to */
export type Master = "people" | "expense_categories" | "income_categories" | "payment_methods";
export type Contract = MonthlyExpense | PeriodicExpense;
export type IncomeEntry = Omit<Income, "id">;

export interface Change<C extends Collection = Collection> {
  type: "change";
  collection: C;
  upsert: Row<C>[];
  delete: string[];
}

/** Who is told about cancellation deadlines, and how many days ahead */
export interface Reminders {
  recipients: string[];
  days: number;
  options: { action: string; name: string }[];
}

export type BudgetEvent =
  | { type: "snapshot"; data: Budget }
  | Change
  | { type: "household"; household: Household }
  | { type: "denied" } | { type: "closed" };

/** The part of Home Assistant's frontend API the panel uses */
export interface HomeAssistant {
  language?: string;
  locale?: { language?: string };
  config?: { currency?: string };
  themes?: { darkMode?: boolean };
  connection: {
    subscribeMessage<T>(callback: (event: T) => void, message: Record<string, unknown>): Promise<() => void>;
  };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
}

export interface Route {
  path: string;
}

export interface PanelInfo {
  url_path: string;
}
