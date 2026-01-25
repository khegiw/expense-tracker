# State Management

Zustand stores for global application state.

## Store Organization

```
stores/
├── useAppStore.ts           # Combined app store (single store pattern)
├── selectors.ts             # Derived state selectors
└── types.ts                 # Store type definitions
```

## Store Structure

```typescript
import { create } from 'zustand';
import { Category, Income, Expense, Asset } from '../types';

interface AppState {
  categories: Category[];
  income: Income[];
  expenses: Expense[];
  assets: Asset[];

  isLoading: boolean;
  isInitialized: boolean;

  loadCategories: () => Promise<void>;
  addCategory: (name: string) => Promise<Category>;
  updateCategory: (id: string, name: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;

  loadIncome: () => Promise<void>;
  addIncome: (data: Omit<Income, 'id' | 'createdAt'>) => Promise<Income>;
  updateIncome: (id: string, data: Partial<Income>) => Promise<void>;
  deleteIncome: (id: string) => Promise<void>;

  loadExpenses: () => Promise<void>;
  addExpense: (data: Omit<Expense, 'id' | 'createdAt'>) => Promise<Expense>;
  updateExpense: (id: string, data: Partial<Expense>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;

  loadAssets: () => Promise<void>;
  addAsset: (data: Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Asset>;
  updateAsset: (id: string, data: Partial<Asset>) => Promise<void>;
  deleteAsset: (id: string) => Promise<void>;

  initialize: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  categories: [],
  income: [],
  expenses: [],
  assets: [],
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    set({ isLoading: true });
    await Promise.all([
      get().loadCategories(),
      get().loadIncome(),
      get().loadExpenses(),
      get().loadAssets(),
    ]);
    set({ isLoading: false, isInitialized: true });
  },
}));
```

## Selectors (Computed Values)

```typescript
import { useAppStore } from './useAppStore';

export const useTotalIncome = () =>
  useAppStore((state) =>
    state.income.reduce((sum, i) => sum + i.amount, 0)
  );

export const useTotalExpenses = () =>
  useAppStore((state) =>
    state.expenses.reduce((sum, e) => sum + e.amount, 0)
  );

export const useTotalAssets = () =>
  useAppStore((state) =>
    state.assets.reduce((sum, a) => sum + a.value, 0)
  );

export const useCashPosition = () => {
  const totalIncome = useTotalIncome();
  const totalExpenses = useTotalExpenses();
  const totalAssets = useTotalAssets();
  return totalIncome - totalExpenses + totalAssets;
};

export const useMonthlyTotals = (year: number, month: number) => {
  const startOfMonth = new Date(year, month, 1).getTime();
  const endOfMonth = new Date(year, month + 1, 1).getTime();

  return useAppStore((state) => {
    const monthlyIncome = state.income
      .filter((i) => i.date >= startOfMonth && i.date < endOfMonth)
      .reduce((sum, i) => sum + i.amount, 0);

    const monthlyExpenses = state.expenses
      .filter((e) => e.date >= startOfMonth && e.date < endOfMonth)
      .reduce((sum, e) => sum + e.amount, 0);

    return { monthlyIncome, monthlyExpenses, net: monthlyIncome - monthlyExpenses };
  });
};

export const useCategoryById = (id: string) =>
  useAppStore((state) => state.categories.find((c) => c.id === id));
```

## State Management Patterns

- **Single store:** All app state in one store for simplicity
- **Actions in store:** CRUD operations defined as store methods
- **Services separation:** Actions call service layer for DB operations
- **Optimistic updates:** Update UI immediately, rollback on error
- **Selector hooks:** Derived state computed via selectors for performance
