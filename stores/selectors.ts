import { useAppStore } from './useAppStore';

export function useTotalIncome(): number {
  return useAppStore((state) => state.income.reduce((sum, inc) => sum + inc.amount, 0));
}

export function useTotalExpenses(): number {
  return useAppStore((state) => state.expenses.reduce((sum, exp) => sum + exp.amount, 0));
}

export function useTotalAssets(): number {
  return useAppStore((state) => state.assets.reduce((sum, asset) => sum + asset.value, 0));
}

export function useCashPosition(): number {
  return useTotalAssets();
}

export function useRecentEntries(limit: number = 5) {
  const income = useAppStore((state) => state.income);
  const expenses = useAppStore((state) => state.expenses);

  const entries = [
    ...income.map((e) => ({ ...e, type: 'income' as const })),
    ...expenses.map((e) => ({ ...e, type: 'expense' as const })),
  ]
    .sort((a, b) => b.date - a.date)
    .slice(0, limit);

  return entries;
}
