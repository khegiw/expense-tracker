import type { Expense } from '../types';
import { getDatabase } from './database';
import { generateUUID } from '../utils/uuid';
import { adjustAssetValue } from './assetService';

export function getAllExpenses(): Expense[] {
  const db = getDatabase();
  return db.getAllSync<Expense>('SELECT * FROM expenses ORDER BY date DESC');
}

export function getExpenseById(id: string): Expense | null {
  const db = getDatabase();
  const result = db.getFirstSync<Expense>('SELECT * FROM expenses WHERE id = ?', [id]);
  return result ?? null;
}

export function getExpensesByCategory(categoryId: string): Expense[] {
  const db = getDatabase();
  return db.getAllSync<Expense>('SELECT * FROM expenses WHERE category_id = ? ORDER BY date DESC', [categoryId]);
}

export function createExpense(
  amount: number,
  date: number,
  categoryId: string,
  notes: string | null = null,
  assetId: string | null = null
): Expense {
  if (typeof amount !== 'number' || amount < 0) {
    throw new Error('Expense amount must be a non-negative number');
  }

  if (typeof date !== 'number' || date < 0) {
    throw new Error('Expense date must be a valid timestamp');
  }

  if (!categoryId || categoryId.trim().length === 0) {
    throw new Error('Expense category is required');
  }

  const id = generateUUID();
  const createdAt = Date.now();
  const db = getDatabase();

  db.runSync('INSERT INTO expenses (id, amount, date, category_id, notes, asset_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', [
    id,
    amount,
    date,
    categoryId,
    notes,
    assetId,
    createdAt,
  ]);

  if (assetId) {
    adjustAssetValue(assetId, -amount);
  }

  return { id, amount, date, categoryId, notes, assetId, createdAt };
}

export function updateExpense(
  id: string,
  amount: number,
  date: number,
  categoryId: string,
  notes: string | null = null,
  assetId: string | null = null
): Expense | null {
  if (typeof amount !== 'number' || amount < 0) {
    throw new Error('Expense amount must be a non-negative number');
  }

  if (typeof date !== 'number' || date < 0) {
    throw new Error('Expense date must be a valid timestamp');
  }

  if (!categoryId || categoryId.trim().length === 0) {
    throw new Error('Expense category is required');
  }

  const db = getDatabase();
  const existing = getExpenseById(id);

  if (!existing) {
    return null;
  }

  if (existing.assetId) {
    adjustAssetValue(existing.assetId, existing.amount);
  }

  db.runSync('UPDATE expenses SET amount = ?, date = ?, category_id = ?, notes = ?, asset_id = ? WHERE id = ?', [
    amount,
    date,
    categoryId,
    notes,
    assetId,
    id,
  ]);

  if (assetId) {
    adjustAssetValue(assetId, -amount);
  }

  return { ...existing, amount, date, categoryId, notes, assetId };
}

export function deleteExpense(id: string): boolean {
  const db = getDatabase();
  const existing = getExpenseById(id);

  if (existing?.assetId) {
    adjustAssetValue(existing.assetId, existing.amount);
  }

  const result = db.runSync('DELETE FROM expenses WHERE id = ?', [id]);
  return result.changes > 0;
}
