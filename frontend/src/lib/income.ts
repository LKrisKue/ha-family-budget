import type { Budget, Income, IncomeEntry } from "../shared/types.ts";

export const incomeAmount = (rows: Income[], personId: string, categoryId: string, month: string): number =>
  rows.find((r) => r.person_id === personId && r.category_id === categoryId && r.month.startsWith(month))?.amount ?? 0;

/** All amounts of one month, addressed to other months. Zeros are included so that nothing old stays behind. */
export const incomeEntries = (data: Budget, from: string, to: string[]): IncomeEntry[] =>
  to.flatMap((month) =>
    data.people.flatMap((p) =>
      data.income_categories.map((c) => ({
        person_id: p.id,
        category_id: c.id,
        month: `${month}-01`,
        amount: incomeAmount(data.income, p.id, c.id, from),
      }))
    )
  );
