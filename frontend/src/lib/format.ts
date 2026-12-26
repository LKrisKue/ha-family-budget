import { parseDay } from "./dates.ts";

export interface Format {
  money(value: number): string;
  percent(value: number): string;
  month(key: string): string;
  day(date: Date): string;
}

/** Numbers and dates in Home Assistant's language and currency */
export function createFormat(language: string, currency: string): Format {
  const money = new Intl.NumberFormat(language, { style: "currency", currency });
  const percent = new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 1 });
  const month = new Intl.DateTimeFormat(language, { month: "long", year: "numeric" });
  const day = new Intl.DateTimeFormat(language, { day: "2-digit", month: "2-digit", year: "numeric" });
  return {
    // Sums of floats may end up at −0.00
    money: (value) => money.format(Math.abs(value) < 0.005 ? 0 : value),
    percent: (value) => percent.format(value),
    month: (key) => {
      const { year, month: m } = parseDay(`${key}-01`);
      return month.format(new Date(year, m, 1));
    },
    day: (date) => day.format(date),
  };
}
