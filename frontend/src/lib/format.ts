import { toDate } from "./dates.ts";

export interface Format {
  money(value: number): string;
  percent(value: number): string;
  /** Amount without currency, for input fields */
  decimal(value: number): string;
  /** Plain number with up to three decimals, for interest rates */
  plain(value: number): string;
  /** Whole amounts for a chart axis up to `top`; all in thousands if that reaches 10,000 */
  axis(value: number, top: number): string;
  month(key: string): string;
  shortMonth(key: string): string;
  weekday(date: Date): string;
  day(date: Date): string;
}

/** Numbers and dates in Home Assistant's language and currency */
export function createFormat(language: string, currency: string): Format {
  const money = new Intl.NumberFormat(language, { style: "currency", currency });
  const percent = new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 1 });
  const decimal = new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const plain = new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 3 });
  const whole = new Intl.NumberFormat(language, { maximumFractionDigits: 1 });
  const shortMonth = new Intl.DateTimeFormat(language, { month: "short" });
  const weekday = new Intl.DateTimeFormat(language, { weekday: "short", day: "numeric", month: "long" });
  const month = new Intl.DateTimeFormat(language, { month: "long", year: "numeric" });
  const day = new Intl.DateTimeFormat(language, { day: "2-digit", month: "2-digit", year: "numeric" });
  return {
    // Sums of floats may end up at −0.00
    money: (value) => money.format(Math.abs(value) < 0.005 ? 0 : value),
    percent: (value) => percent.format(value),
    decimal: (value) => decimal.format(value),
    plain: (value) => plain.format(value),
    axis: (value, top) => (top >= 10_000 && value ? `${whole.format(value / 1000)}k` : whole.format(value)),
    month: (key) => month.format(toDate(`${key}-01`)),
    shortMonth: (key) => shortMonth.format(toDate(`${key}-01`)),
    weekday: (date) => weekday.format(date),
    day: (date) => day.format(date),
  };
}

/**
 * Reads an amount in any notation: the last separator is the decimal mark if one or two digits follow,
 * all others separate thousands. "1.670,00", "1,670.00", "1670" and "1'670" are the same amount.
 */
export const parseAmount = (text: string): number => {
  const cleaned = text.replace(/[^0-9.,]/g, "");
  const match = /^(.*)[.,](\d{1,2})$/.exec(cleaned);
  const whole = (match ? match[1] : cleaned).replace(/[.,]/g, "");
  return Number(`${whole || 0}.${match ? match[2] : 0}`);
};

/** Reads an interest rate. Unlike amounts it has no thousands, so any separator is the decimal mark: "4,995" is just under five. */
export const parseRate = (text: string): number => Number.parseFloat(text.replace(",", "."));
