import { create } from 'zustand';
import type { Category, Income, Expense, Asset, Transfer } from '../types';
import * as categoryService from '../services/categoryService';
import * as incomeService from '../services/incomeService';
import * as expenseService from '../services/expenseService';
import * as assetService from '../services/assetService';
import * as transferService from '../services/transferService';

interface AppState {
  categories: Category[];
  income: Income[];
  expenses: Expense[];
  assets: Asset[];
  transfers: Transfer[];

  loadCategories: () => void;
  loadIncome: () => void;
  loadExpenses: () => void;
  loadAssets: () => void;
  loadTransfers: () => void;
  loadAll: () => void;

  addCategory: (name: string) => Category;
  updateCategory: (id: string, name: string) => Category | null;
  deleteCategory: (id: string) => boolean;

  addIncome: (amount: number, date: number, notes: string | null, assetId: string | null) => Income;
  updateIncome: (id: string, amount: number, date: number, notes: string | null, assetId: string | null) => Income | null;
  deleteIncome: (id: string) => boolean;

  addExpense: (amount: number, date: number, categoryId: string, notes: string | null, assetId: string | null) => Expense;
  updateExpense: (
    id: string,
    amount: number,
    date: number,
    categoryId: string,
    notes: string | null,
    assetId: string | null
  ) => Expense | null;
  deleteExpense: (id: string) => boolean;

  addAsset: (name: string, value: number) => Asset;
  updateAsset: (id: string, name: string, value: number) => Asset | null;
  deleteAsset: (id: string) => boolean;

  addTransfer: (fromAssetId: string, toAssetId: string, amount: number, date?: number) => Transfer;
}

export const useAppStore = create<AppState>((set) => ({
  categories: [],
  income: [],
  expenses: [],
  assets: [],
  transfers: [],

  loadCategories: () => {
    set({ categories: categoryService.getAllCategories() });
  },

  loadIncome: () => {
    set({ income: incomeService.getAllIncome() });
  },

  loadExpenses: () => {
    set({ expenses: expenseService.getAllExpenses() });
  },

  loadAssets: () => {
    set({ assets: assetService.getAllAssets() });
  },

  loadTransfers: () => {
    set({ transfers: transferService.getAllTransfers() });
  },

  loadAll: () => {
    set({
      categories: categoryService.getAllCategories(),
      income: incomeService.getAllIncome(),
      expenses: expenseService.getAllExpenses(),
      assets: assetService.getAllAssets(),
      transfers: transferService.getAllTransfers(),
    });
  },

  addCategory: (name) => {
    const category = categoryService.createCategory(name);
    set((state) => ({ categories: [...state.categories, category] }));
    return category;
  },

  updateCategory: (id, name) => {
    const updated = categoryService.updateCategory(id, name);
    if (updated) {
      set((state) => ({
        categories: state.categories.map((c) => (c.id === id ? updated : c)),
      }));
    }
    return updated;
  },

  deleteCategory: (id) => {
    const deleted = categoryService.deleteCategory(id);
    if (deleted) {
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
      }));
    }
    return deleted;
  },

  addIncome: (amount, date, notes, assetId) => {
    const income = incomeService.createIncome(amount, date, notes, assetId);
    set((state) => ({
      income: [...state.income, income],
      assets: assetId ? assetService.getAllAssets() : state.assets,
    }));
    return income;
  },

  updateIncome: (id, amount, date, notes, assetId) => {
    const updated = incomeService.updateIncome(id, amount, date, notes, assetId);
    if (updated) {
      set((state) => ({
        income: state.income.map((i) => (i.id === id ? updated : i)),
        assets: assetService.getAllAssets(),
      }));
    }
    return updated;
  },

  deleteIncome: (id) => {
    const existing = incomeService.getIncomeById(id);
    const deleted = incomeService.deleteIncome(id);
    if (deleted) {
      set((state) => ({
        income: state.income.filter((i) => i.id !== id),
        assets: existing?.assetId ? assetService.getAllAssets() : state.assets,
      }));
    }
    return deleted;
  },

  addExpense: (amount, date, categoryId, notes, assetId) => {
    const expense = expenseService.createExpense(amount, date, categoryId, notes, assetId);
    set((state) => ({
      expenses: [...state.expenses, expense],
      assets: assetId ? assetService.getAllAssets() : state.assets,
    }));
    return expense;
  },

  updateExpense: (id, amount, date, categoryId, notes, assetId) => {
    const updated = expenseService.updateExpense(id, amount, date, categoryId, notes, assetId);
    if (updated) {
      set((state) => ({
        expenses: state.expenses.map((e) => (e.id === id ? updated : e)),
        assets: assetService.getAllAssets(),
      }));
    }
    return updated;
  },

  deleteExpense: (id) => {
    const existing = expenseService.getExpenseById(id);
    const deleted = expenseService.deleteExpense(id);
    if (deleted) {
      set((state) => ({
        expenses: state.expenses.filter((e) => e.id !== id),
        assets: existing?.assetId ? assetService.getAllAssets() : state.assets,
      }));
    }
    return deleted;
  },

  addAsset: (name, value) => {
    const asset = assetService.createAsset(name, value);
    set((state) => ({ assets: [...state.assets, asset] }));
    return asset;
  },

  updateAsset: (id, name, value) => {
    const updated = assetService.updateAsset(id, name, value);
    if (updated) {
      set((state) => ({
        assets: state.assets.map((a) => (a.id === id ? updated : a)),
      }));
    }
    return updated;
  },

  deleteAsset: (id) => {
    const deleted = assetService.deleteAsset(id);
    if (deleted) {
      set((state) => ({
        assets: state.assets.filter((a) => a.id !== id),
      }));
    }
    return deleted;
  },

  addTransfer: (fromAssetId, toAssetId, amount, date) => {
    const transfer = transferService.createTransfer({ fromAssetId, toAssetId, amount, date });
    set((state) => ({
      transfers: [...state.transfers, transfer],
      assets: assetService.getAllAssets(),
    }));
    return transfer;
  },
}));
