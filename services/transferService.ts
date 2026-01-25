import type { Transfer } from '../types';
import { getDatabase } from './database';
import { generateUUID } from '../utils/uuid';
import { getAssetById } from './assetService';

export interface CreateTransferParams {
  fromAssetId: string;
  toAssetId: string;
  amount: number;
  date?: number;
}

export function getAllTransfers(): Transfer[] {
  const db = getDatabase();
  const rows = db.getAllSync<{
    id: string;
    from_asset_id: string;
    to_asset_id: string;
    amount: number;
    date: number;
    created_at: number;
  }>('SELECT * FROM transfers ORDER BY date DESC, created_at DESC');

  return rows.map((row) => ({
    id: row.id,
    fromAssetId: row.from_asset_id,
    toAssetId: row.to_asset_id,
    amount: row.amount,
    date: row.date,
    createdAt: row.created_at,
  }));
}

export function getTransfersByAsset(assetId: string): Transfer[] {
  const db = getDatabase();
  const rows = db.getAllSync<{
    id: string;
    from_asset_id: string;
    to_asset_id: string;
    amount: number;
    date: number;
    created_at: number;
  }>(
    'SELECT * FROM transfers WHERE from_asset_id = ? OR to_asset_id = ? ORDER BY date DESC, created_at DESC',
    [assetId, assetId]
  );

  return rows.map((row) => ({
    id: row.id,
    fromAssetId: row.from_asset_id,
    toAssetId: row.to_asset_id,
    amount: row.amount,
    date: row.date,
    createdAt: row.created_at,
  }));
}

export function getTransferById(id: string): Transfer | null {
  const db = getDatabase();
  const row = db.getFirstSync<{
    id: string;
    from_asset_id: string;
    to_asset_id: string;
    amount: number;
    date: number;
    created_at: number;
  }>('SELECT * FROM transfers WHERE id = ?', [id]);

  if (!row) {
    return null;
  }

  return {
    id: row.id,
    fromAssetId: row.from_asset_id,
    toAssetId: row.to_asset_id,
    amount: row.amount,
    date: row.date,
    createdAt: row.created_at,
  };
}

export function createTransfer(params: CreateTransferParams): Transfer {
  const { fromAssetId, toAssetId, amount, date = Date.now() } = params;

  if (!fromAssetId || !toAssetId) {
    throw new Error('Source and destination assets are required');
  }

  if (fromAssetId === toAssetId) {
    throw new Error('Source and destination assets must be different');
  }

  if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
    throw new Error('Transfer amount must be a positive number');
  }

  const sourceAsset = getAssetById(fromAssetId);
  if (!sourceAsset) {
    throw new Error('Source asset not found');
  }

  const destAsset = getAssetById(toAssetId);
  if (!destAsset) {
    throw new Error('Destination asset not found');
  }

  if (sourceAsset.value < amount) {
    throw new Error('Insufficient balance in source asset');
  }

  const id = generateUUID();
  const createdAt = Date.now();
  const updatedAt = createdAt;
  const db = getDatabase();

  db.execSync('BEGIN TRANSACTION');

  try {
    const newSourceValue = sourceAsset.value - amount;
    db.runSync('UPDATE assets SET value = ?, updated_at = ? WHERE id = ?', [
      newSourceValue,
      updatedAt,
      fromAssetId,
    ]);

    const newDestValue = destAsset.value + amount;
    db.runSync('UPDATE assets SET value = ?, updated_at = ? WHERE id = ?', [newDestValue, updatedAt, toAssetId]);

    db.runSync(
      'INSERT INTO transfers (id, from_asset_id, to_asset_id, amount, date, created_at) VALUES (?, ?, ?, ?, ?, ?)',
      [id, fromAssetId, toAssetId, amount, date, createdAt]
    );

    db.execSync('COMMIT');
  } catch (error) {
    db.execSync('ROLLBACK');
    throw error;
  }

  return {
    id,
    fromAssetId,
    toAssetId,
    amount,
    date,
    createdAt,
  };
}

export function deleteTransfer(id: string): boolean {
  const db = getDatabase();
  const result = db.runSync('DELETE FROM transfers WHERE id = ?', [id]);
  return result.changes > 0;
}
