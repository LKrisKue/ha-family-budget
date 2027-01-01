import type { Budget, Loan, MonthlyExpense } from "../shared/types.ts";
import { monthOf, parseDay, shiftMonth } from "./dates.ts";
import { amountIn, applies } from "./prices.ts";

/** A monthly expense that pays off a loan */
export type LoanContract = MonthlyExpense & { loan: Loan };

export const loansOf = (data: Budget): LoanContract[] => data.monthly_expenses.filter((r): r is LoanContract => !!r.loan);

/** What happened to the debt in a period */
export interface Movement {
  /** Instalments and additional repayments, without the interest they contain */
  repaid: number;
  interest: number;
  drawn: number;
  /** Differences found when the debt was compared with the bank */
  adjusted: number;
  /** Debt of a loan that was taken out in the period */
  opened: number;
}

const NOTHING: Movement = { repaid: 0, interest: 0, drawn: 0, adjusted: 0, opened: 0 };

const plus = (a: Movement, b: Partial<Movement>): Movement => ({
  repaid: a.repaid + (b.repaid ?? 0),
  interest: a.interest + (b.interest ?? 0),
  drawn: a.drawn + (b.drawn ?? 0),
  adjusted: a.adjusted + (b.adjusted ?? 0),
  opened: a.opened + (b.opened ?? 0),
});

/** Change of the debt: negative means it shrinks */
export const netChange = (m: Movement): number => m.opened + m.drawn + m.adjusted - m.repaid;

export interface LoanMonth {
  key: string;
  /** Debt at the end of the month */
  balance: number;
  /** Ends after today */
  forecast: boolean;
}

/** What was or will be paid in a month */
export interface PlanMonth extends LoanMonth {
  /** Additional repayments included */
  repaid: number;
  interest: number;
  extra: number;
  drawn: number;
}

/** What is charged on a payment day */
export interface LoanPayment {
  total: number;
  interest: number;
  /** Still to come */
  ahead: boolean;
}

export interface LoanCourse {
  /** From the month of the known debt until it is paid off, the contract ends or nothing more is to be expected */
  months: PlanMonth[];
  /** By month */
  payments: Map<string, LoanPayment>;
  /** Debt today */
  balance: number;
  /** What happened until today, by month */
  past: Map<string, Movement>;
  /** Month of the last instalment, if it gets that far */
  paidOff: string | null;
  /** The last instalment, which settles what is left */
  finalPayment: number;
  /** Still owed when the contract ends */
  residual: number;
  /** The instalment does not cover the interest (or there is none), so the debt never ends */
  endless: boolean;
  /** Interest from today until the end of the course */
  interestAhead: number;
}

/** Nobody plans further than this */
const MAX_MONTHS_AHEAD = 600;
const CENT = 0.005;

const cents = (n: number): number => Math.round(n * 100) / 100;

/** Days as banks count them: every month has 30, every year 360 */
const dayNumber = (iso: string): number => {
  const { year, month, day } = parseDay(iso);
  return (year * 12 + month) * 30 + Math.min(day, 30);
};

/** Was the loan taken out when its recording began? Then it did not exist before. */
export const isNew = (r: LoanContract): boolean => !!r.valid_from && r.valid_from.slice(0, 7) >= r.loan.balance_date.slice(0, 7);

/**
 * Follows the debt day by day from the known balance: interest builds up daily (30/360) and is charged with the
 * instalment, the rest of the instalment repays. Draws and additional repayments count from their day on, a balance
 * according to the bank replaces the calculated one. What was paid on the day of the known balance is already in it.
 */
export function courseOf(contract: LoanContract, today: Date): LoanCourse {
  const { loan } = contract;
  const begin = dayNumber(loan.balance_date);
  const now = dayNumber(`${monthOf(today)}-${String(today.getDate()).padStart(2, "0")}`);
  const nowKey = monthOf(today);
  const firstKey = loan.balance_date.slice(0, 7);
  const lastBooking = loan.bookings.at(-1)?.date.slice(0, 7) ?? "";
  const lastChange = contract.changes.at(-1)?.from.slice(0, 7) ?? "";

  let balance = loan.balance;
  let accrued = 0;
  let clock = begin;
  // Between the instalment before and the known balance, interest has built up that the next instalment pays
  if (!isNew(contract)) {
    const payday = Math.min(loan.payment_day, 30);
    const since = (((begin - payday) % 30) + 30) % 30;
    accrued = (loan.balance * amountIn(loan.interest, firstKey) * since) / 36_000;
  }

  const past = new Map<string, Movement>();
  const months: PlanMonth[] = [];
  const payments = new Map<string, LoanPayment>();
  let balanceToday = begin <= now ? balance : 0;
  let interestAhead = 0;
  let paidOff: string | null = null;
  let finalPayment = 0;
  let endless = false;
  if (begin <= now) past.set(firstKey, plus(NOTHING, isNew(contract) ? { opened: loan.balance } : {}));

  for (let i = 0; ; i++) {
    const key = shiftMonth(firstKey, i);
    const { year, month } = parseDay(`${key}-01`);
    const start = (year * 12 + month) * 30;
    const rate = amountIn(loan.interest, key);
    const paidNow = { repaid: 0, interest: 0, extra: 0, drawn: 0 };
    const passTo = (day: number): void => {
      accrued += (balance * rate * (day - clock)) / 36_000;
      clock = day;
    };
    const events: { day: number; order: number; run: () => Partial<Movement> }[] = loan.bookings
      .filter((b) => b.date.startsWith(key))
      .map((b) => ({
        day: dayNumber(b.date),
        order: { draw: 1, extra: 2, balance: 3 }[b.type],
        run: () => {
          const before = balance;
          balance = b.type === "draw" ? cents(balance + b.amount) : b.type === "extra" ? cents(Math.max(0, balance - b.amount)) : b.amount;
          if (b.type === "draw") paidNow.drawn += b.amount;
          if (b.type === "extra") {
            paidNow.extra += before - balance;
            paidNow.repaid += before - balance;
          }
          return b.type === "draw" ? { drawn: b.amount } : b.type === "extra" ? { repaid: before - balance } : { adjusted: balance - before };
        },
      }));
    const payday = start + Math.min(loan.payment_day, 30);
    if (payday > begin) {
      events.push({
        day: payday,
        order: 0,
        run: () => {
          const interest = cents(accrued);
          accrued = 0;
          const owed = balance + interest;
          const due = !applies(contract, key)
            ? 0
            : loan.repayment
              ? cents(interest + Math.min(balance, Math.max(loan.repayment.amount, (balance * (loan.repayment.percent ?? 0)) / 100)))
              : amountIn(contract, key);
          // Banks settle the last cents with the last instalment
          const paid = due && owed - due < 1 ? owed : due;
          const before = balance;
          balance = cents(owed - paid);
          paidNow.interest += Math.min(interest, paid);
          paidNow.repaid += Math.max(0, paid - interest);
          payments.set(key, { total: paid, interest: Math.min(interest, paid), ahead: payday > now });
          if (before > 0 && balance < CENT) finalPayment = cents(paid);
          // Interest that is not covered adds to the debt: a negative repayment
          return { interest, repaid: before - balance };
        },
      });
    }
    events.sort((a, b) => a.day - b.day || a.order - b.order);
    for (const event of events) {
      passTo(event.day);
      const movement = event.run();
      if (event.day <= now) {
        past.set(key, plus(past.get(key) ?? NOTHING, movement));
        balanceToday = balance;
      } else interestAhead += movement.interest ?? 0;
    }
    passTo(start + 30);
    months.push({ key, balance, forecast: key >= nowKey, ...paidNow });

    if (key < nowKey || key < lastBooking) continue;
    if (balance < CENT) {
      // The month it reached zero, which may lie in the past
      let first = months.length - 1;
      while (first > 0 && months[first - 1].balance < CENT) first--;
      paidOff = months[first].key;
      break;
    }
    if (contract.valid_until && contract.valid_until.slice(0, 7) <= key) break;
    const covered = loan.repayment ? applies(contract, key) : amountIn(contract, key) > (balance * rate) / 1200;
    const later = key < lastChange || (loan.interest.changes.at(-1)?.from.slice(0, 7) ?? "") > key || (!!contract.valid_from && contract.valid_from.slice(0, 7) > key);
    if ((!covered && !later) || i > MAX_MONTHS_AHEAD) {
      endless = true;
      break;
    }
  }
  return {
    months,
    payments,
    balance: balanceToday,
    past,
    paidOff,
    finalPayment: paidOff ? finalPayment : 0,
    residual: paidOff || endless ? 0 : balance,
    endless,
    interestAhead: cents(interestAhead),
  };
}

/** The plan by year, from the first month in which something was paid or drawn to the last */
export function planYears(months: PlanMonth[]): { year: string; repaid: number; interest: number; balance: number; months: PlanMonth[] }[] {
  const moved = (m: PlanMonth) => m.repaid + m.interest + m.drawn > 0;
  const used = months.slice(Math.max(0, months.findIndex(moved)), months.findLastIndex(moved) + 1);
  return [...new Set(used.map((m) => m.key.slice(0, 4)))].map((year) => {
    const own = used.filter((m) => m.key.startsWith(year));
    const total = (field: "repaid" | "interest") => cents(own.reduce((a, m) => a + m[field], 0));
    return { year, repaid: total("repaid"), interest: total("interest"), balance: own.at(-1)!.balance, months: own };
  });
}

const WINDOW = 12;

/** What happened in the last twelve months up to today */
export const lastYear = (course: LoanCourse, today: Date): Movement => {
  const from = shiftMonth(monthOf(today), 1 - WINDOW);
  return [...course.past].reduce((a, [key, m]) => (key >= from ? plus(a, m) : a), NOTHING);
};

export const addMovements = (list: Movement[]): Movement => list.reduce((a, m) => plus(a, m), NOTHING);

/**
 * All debts together by month. Begins when every loan is known, so that starting to record an old loan does not look
 * like new debt; a loan taken out later is new debt and shows as such.
 */
export function totalCourse(contracts: LoanContract[], courses: LoanCourse[], today: Date, ahead: number): LoanMonth[] {
  if (!contracts.length) return [];
  const starts = contracts.map((r) => r.loan.balance_date.slice(0, 7));
  const old = starts.filter((_, i) => !isNew(contracts[i]));
  const first = old.length ? old.reduce((a, b) => (a > b ? a : b)) : starts.reduce((a, b) => (a < b ? a : b));
  const nowKey = monthOf(today);
  const limit = shiftMonth(nowKey, ahead);
  const ends = courses.map((c) => c.months.at(-1)!.key);
  const last = [ends.reduce((a, b) => (a > b ? a : b)), limit].sort()[0];
  const byMonth = courses.map((c) => new Map(c.months.map((m) => [m.key, m.balance])));
  const result: LoanMonth[] = [];
  for (let key = first; key <= last; key = shiftMonth(key, 1)) {
    const balance = byMonth.reduce((a, months, i) => a + (months.get(key) ?? (key > ends[i] ? courses[i].months.at(-1)!.balance : 0)), 0);
    result.push({ key, balance: cents(balance), forecast: key >= nowKey });
  }
  return result;
}

