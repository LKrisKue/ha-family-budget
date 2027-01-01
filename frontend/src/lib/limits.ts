import type { Budget, ExpenseCategory } from "../shared/types.ts";
import { lastDayOf, monthOf, parseDay } from "./dates.ts";
import { spentByCategory } from "./stats.ts";

export interface LimitStatus {
  category: ExpenseCategory;
  limit: number;
  spent: number;
  /** Negative when the limit is exceeded */
  left: number;
}

/** Categories with a monthly limit, the tightest first. Everything in the category counts, like in the statistics. */
export const limitsIn = (data: Budget, key: string): LimitStatus[] => {
  const spent = spentByCategory(data, key);
  return data.expense_categories
    .flatMap((category) => {
      const { limit } = category;
      if (!limit) return [];
      const used = spent.get(category.id) ?? 0;
      return [{ category, limit, spent: used, left: limit - used }];
    })
    .sort((a, b) => a.left / a.limit - b.left / b.limit || a.category.name.localeCompare(b.category.name));
};

/** Days of the month that are left, today included; null for any other month */
export const daysLeftIn = (key: string, today: Date): number | null =>
  key === monthOf(today) ? parseDay(lastDayOf(key)).day - today.getDate() + 1 : null;
