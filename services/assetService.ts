import type { Asset } from '../types';
import { getDatabase } from './database';
import { generateUUID } from '../utils/uuid';

export function getAllAssets(): Asset[] {
  const db = getDatabase();
  return db.getAllSync<Asset>('SELECT * FROM assets ORDER BY created_at DESC');
}

export function getAssetById(id: string): Asset | null {
  const db = getDatabase();
  const result = db.getFirstSync<Asset>('SELECT * FROM assets WHERE id = ?', [id]);
  return result ?? null;
}

export function createAsset(name: string, value: number): Asset {
  if (!name || name.trim().length === 0) {
    throw new Error('Asset name is required');
  }

  if (typeof value !== 'number' || value < 0) {
    throw new Error('Asset value must be a non-negative number');
  }

  const id = generateUUID();
  const createdAt = Date.now();
  const updatedAt = createdAt;
  const db = getDatabase();

  db.runSync('INSERT INTO assets (id, name, value, updated_at, created_at) VALUES (?, ?, ?, ?, ?)', [
    id,
    name.trim(),
    value,
    updatedAt,
    createdAt,
  ]);

  return { id, name: name.trim(), value, updatedAt, createdAt };
}

export function updateAsset(id: string, name: string, value: number): Asset | null {
  if (!name || name.trim().length === 0) {
    throw new Error('Asset name is required');
  }

  if (typeof value !== 'number' || value < 0) {
    throw new Error('Asset value must be a non-negative number');
  }

  const db = getDatabase();
  const existing = getAssetById(id);

  if (!existing) {
    return null;
  }

  const updatedAt = Date.now();
  db.runSync('UPDATE assets SET name = ?, value = ?, updated_at = ? WHERE id = ?', [name.trim(), value, updatedAt, id]);

  return { ...existing, name: name.trim(), value, updatedAt };
}

export function deleteAsset(id: string): boolean {
  const db = getDatabase();
  const result = db.runSync('DELETE FROM assets WHERE id = ?', [id]);
  return result.changes > 0;
}

export function adjustAssetValue(id: string, adjustment: number): Asset | null {
  const db = getDatabase();
  const existing = getAssetById(id);

  if (!existing) {
    return null;
  }

  const newValue = Math.max(0, existing.value + adjustment);
  const updatedAt = Date.now();
  db.runSync('UPDATE assets SET value = ?, updated_at = ? WHERE id = ?', [newValue, updatedAt, id]);

  return { ...existing, value: newValue, updatedAt };
}
