/** Calendar days as plain numbers – no time zones involved. Months are "YYYY-MM". */
export interface Day {
  year: number;
  /** 0–11 */
  month: number;
  day: number;
}

export const parseDay = (iso: string): Day => ({
  year: +iso.slice(0, 4),
  month: +iso.slice(5, 7) - 1,
  day: +iso.slice(8, 10),
});

const daysInMonth = (year: number, month: number): number => new Date(year, month + 1, 0).getDate();

/** n months after the start; the 31st becomes the last day of shorter months */
export const addMonths = (start: Day, n: number): Date => {
  const index = start.year * 12 + start.month + n;
  const year = Math.floor(index / 12);
  const month = index - year * 12;
  return new Date(year, month, Math.min(start.day, daysInMonth(year, month)));
};

export const monthKey = (year: number, month: number): string => `${year}-${String(month + 1).padStart(2, "0")}`;

export const monthOf = (date: Date): string => monthKey(date.getFullYear(), date.getMonth());

export const isoDay = (date: Date): string => `${monthOf(date)}-${String(date.getDate()).padStart(2, "0")}`;

export const lastDayOf = (key: string): string => {
  const { year, month } = parseDay(`${key}-01`);
  return isoDay(new Date(year, month + 1, 0));
};

export const toDate = (iso: string): Date => addMonths(parseDay(iso), 0);

export const shiftMonth = (key: string, n: number): string => {
  const { year, month } = parseDay(`${key}-01`);
  return monthOf(new Date(year, month + n, 1));
};

export const startOfDay = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const daysUntil = (date: Date, since: Date): number =>
  Math.round((startOfDay(date).getTime() - startOfDay(since).getTime()) / 86_400_000);
