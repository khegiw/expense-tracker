import type { Income } from '../types';
import { getDatabase } from './database';
import { generateUUID } from '../utils/uuid';
import { adjustAssetValue } from './assetService';

export function getAllIncome(): Income[] {
  const db = getDatabase();
  return db.getAllSync<Income>('SELECT * FROM income ORDER BY date DESC');
}

export function getIncomeById(id: string): Income | null {
  const db = getDatabase();
  const result = db.getFirstSync<Income>('SELECT * FROM income WHERE id = ?', [id]);
  return result ?? null;
}

export function createIncome(
  amount: number,
  date: number,
  notes: string | null = null,
  assetId: string | null = null
): Income {
  if (typeof amount !== 'number' || amount < 0) {
    throw new Error('Income amount must be a non-negative number');
  }

  if (typeof date !== 'number' || date < 0) {
    throw new Error('Income date must be a valid timestamp');
  }

  const id = generateUUID();
  const createdAt = Date.now();
  const db = getDatabase();

  db.runSync('INSERT INTO income (id, amount, date, notes, asset_id, created_at) VALUES (?, ?, ?, ?, ?, ?)', [
    id,
    amount,
    date,
    notes,
    assetId,
    createdAt,
  ]);

  if (assetId) {
    adjustAssetValue(assetId, amount);
  }

  return { id, amount, date, notes, assetId, createdAt };
}

export function updateIncome(
  id: string,
  amount: number,
  date: number,
  notes: string | null = null,
  assetId: string | null = null
): Income | null {
  if (typeof amount !== 'number' || amount < 0) {
    throw new Error('Income amount must be a non-negative number');
  }

  if (typeof date !== 'number' || date < 0) {
    throw new Error('Income date must be a valid timestamp');
  }

  const db = getDatabase();
  const existing = getIncomeById(id);

  if (!existing) {
    return null;
  }

  if (existing.assetId) {
    adjustAssetValue(existing.assetId, -existing.amount);
  }

  db.runSync('UPDATE income SET amount = ?, date = ?, notes = ?, asset_id = ? WHERE id = ?', [
    amount,
    date,
    notes,
    assetId,
    id,
  ]);

  if (assetId) {
    adjustAssetValue(assetId, amount);
  }

  return { ...existing, amount, date, notes, assetId };
}

export function deleteIncome(id: string): boolean {
  const db = getDatabase();
  const existing = getIncomeById(id);

  if (existing?.assetId) {
    adjustAssetValue(existing.assetId, -existing.amount);
  }

  const result = db.runSync('DELETE FROM income WHERE id = ?', [id]);
  return result.changes > 0;
}
