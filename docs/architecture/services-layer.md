# Services Layer

Data access layer abstracting SQLite operations.

## Service Organization

```
services/
├── database.ts              # Database initialization & connection
├── categoryService.ts       # Category CRUD operations
├── incomeService.ts         # Income CRUD operations
├── expenseService.ts        # Expense CRUD operations
├── assetService.ts          # Asset CRUD operations
└── summaryService.ts        # Aggregation queries
```

## Database Service

```typescript
import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;

  db = await SQLite.openDatabaseAsync('budget_tracker.db');
  await initializeSchema(db);
  return db;
}

async function initializeSchema(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS income (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      category_id TEXT NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      value REAL NOT NULL CHECK (value >= 0),
      updated_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_income_date ON income(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);
  `);
}
```

## Example Service (Expense)

```typescript
import { getDatabase } from './database';
import { Expense } from '../types';
import { generateUUID } from '../utils/uuid';

export async function getAllExpenses(): Promise<Expense[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{
    id: string;
    amount: number;
    date: number;
    category_id: string;
    notes: string | null;
    created_at: number;
  }>('SELECT * FROM expenses ORDER BY date DESC');

  return rows.map((row) => ({
    id: row.id,
    amount: row.amount,
    date: row.date,
    categoryId: row.category_id,
    notes: row.notes,
    createdAt: row.created_at,
  }));
}

export async function createExpense(data: {
  amount: number;
  date: number;
  categoryId: string;
  notes: string | null;
}): Promise<Expense> {
  const db = await getDatabase();
  const id = generateUUID();
  const createdAt = Date.now();

  await db.runAsync(
    'INSERT INTO expenses (id, amount, date, category_id, notes, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [id, data.amount, data.date, data.categoryId, data.notes, createdAt]
  );

  return {
    id,
    amount: data.amount,
    date: data.date,
    categoryId: data.categoryId,
    notes: data.notes,
    createdAt,
  };
}

export async function updateExpense(
  id: string,
  data: Partial<Omit<Expense, 'id' | 'createdAt'>>
): Promise<void> {
  const db = await getDatabase();
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  if (data.amount !== undefined) {
    fields.push('amount = ?');
    values.push(data.amount);
  }
  if (data.date !== undefined) {
    fields.push('date = ?');
    values.push(data.date);
  }
  if (data.categoryId !== undefined) {
    fields.push('category_id = ?');
    values.push(data.categoryId);
  }
  if (data.notes !== undefined) {
    fields.push('notes = ?');
    values.push(data.notes);
  }

  if (fields.length === 0) return;

  values.push(id);
  await db.runAsync(
    `UPDATE expenses SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
}

export async function deleteExpense(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}
```

## Service Pattern Summary

| Pattern | Implementation |
|---------|----------------|
| **Singleton DB** | Single database connection cached in module |
| **Async/await** | All operations return Promises |
| **Type mapping** | Convert snake_case DB columns to camelCase TS |
| **UUID generation** | Client-side ID generation before insert |
| **Parameterized queries** | Prevent SQL injection |
