import type { Category } from '../types';
import { getDatabase } from './database';
import { generateUUID } from '../utils/uuid';

export function getAllCategories(): Category[] {
  const db = getDatabase();
  return db.getAllSync<Category>('SELECT * FROM categories ORDER BY created_at DESC');
}

export function getCategoryById(id: string): Category | null {
  const db = getDatabase();
  const result = db.getFirstSync<Category>('SELECT * FROM categories WHERE id = ?', [id]);
  return result ?? null;
}

export function createCategory(name: string): Category {
  if (!name || name.trim().length === 0) {
    throw new Error('Category name is required');
  }

  const id = generateUUID();
  const createdAt = Date.now();
  const db = getDatabase();

  db.runSync('INSERT INTO categories (id, name, created_at) VALUES (?, ?, ?)', [id, name.trim(), createdAt]);

  return { id, name: name.trim(), createdAt };
}

export function updateCategory(id: string, name: string): Category | null {
  if (!name || name.trim().length === 0) {
    throw new Error('Category name is required');
  }

  const db = getDatabase();
  const existing = getCategoryById(id);

  if (!existing) {
    return null;
  }

  db.runSync('UPDATE categories SET name = ? WHERE id = ?', [name.trim(), id]);

  return { ...existing, name: name.trim() };
}

export function deleteCategory(id: string): boolean {
  const db = getDatabase();
  const result = db.runSync('DELETE FROM categories WHERE id = ?', [id]);
  return result.changes > 0;
}
