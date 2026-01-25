import { getDatabase } from './database';

export interface MonthlyTotals {
  income: number;
  expenses: number;
  net: number;
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  total: number;
  percentage: number;
}

export function getMonthlyTotals(year: number, month: number): MonthlyTotals {
  const db = getDatabase();
  const monthStart = new Date(year, month, 1).getTime();
  const monthEnd = new Date(year, month + 1, 0, 23, 59, 59).getTime();

  const incomeResult = db.getFirstSync<{ total: string }>(
    'SELECT COALESCE(SUM(amount), 0) as total FROM income WHERE date >= ? AND date <= ?',
    [monthStart, monthEnd]
  );

  const expenseResult = db.getFirstSync<{ total: string }>(
    'SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE date >= ? AND date <= ?',
    [monthStart, monthEnd]
  );

  const income = incomeResult ? parseFloat(incomeResult.total) : 0;
  const expenses = expenseResult ? parseFloat(expenseResult.total) : 0;

  return {
    income,
    expenses,
    net: income - expenses,
  };
}

export function getExpensesByCategory(year: number, month: number): CategoryBreakdown[] {
  const db = getDatabase();
  const monthStart = new Date(year, month, 1).getTime();
  const monthEnd = new Date(year, month + 1, 0, 23, 59, 59).getTime();

  const results = db.getAllSync<{ categoryId: string; categoryName: string; total: string }>(
    `SELECT
      e.category_id as categoryId,
      c.name as categoryName,
      COALESCE(SUM(e.amount), 0) as total
    FROM expenses e
    LEFT JOIN categories c ON e.category_id = c.id
    WHERE e.date >= ? AND e.date <= ?
    GROUP BY e.category_id, c.name
    ORDER BY total DESC`,
    [monthStart, monthEnd]
  );

  const totalExpenses = results.reduce((sum, r) => sum + parseFloat(r.total), 0);

  return results.map((r) => ({
    categoryId: r.categoryId,
    categoryName: r.categoryName || 'Uncategorized',
    total: parseFloat(r.total),
    percentage: totalExpenses > 0 ? (parseFloat(r.total) / totalExpenses) * 100 : 0,
  }));
}

export function getPreviousMonthTotals(year: number, month: number): MonthlyTotals {
  const prevMonth = month - 1;
  const prevYear = prevMonth < 0 ? year - 1 : year;
  const adjustedMonth = prevMonth < 0 ? 11 : prevMonth;
  return getMonthlyTotals(prevYear, adjustedMonth);
}
