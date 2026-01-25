import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export function getDatabase(): SQLite.SQLiteDatabase {
  if (db) {
    return db;
  }

  db = SQLite.openDatabaseSync('budget_tracker.db');

  db.execSync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS income (
      id TEXT PRIMARY KEY NOT NULL,
      amount REAL NOT NULL,
      date INTEGER NOT NULL,
      notes TEXT,
      asset_id TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY NOT NULL,
      amount REAL NOT NULL,
      date INTEGER NOT NULL,
      category_id TEXT NOT NULL,
      notes TEXT,
      asset_id TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
      FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      value REAL NOT NULL,
      updated_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_income_date ON income(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS transfers (
      id TEXT PRIMARY KEY,
      from_asset_id TEXT NOT NULL,
      to_asset_id TEXT NOT NULL,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (from_asset_id) REFERENCES assets(id) ON DELETE RESTRICT,
      FOREIGN KEY (to_asset_id) REFERENCES assets(id) ON DELETE RESTRICT
    );

    CREATE INDEX IF NOT EXISTS idx_transfers_date ON transfers(date);
    CREATE INDEX IF NOT EXISTS idx_transfers_from_asset ON transfers(from_asset_id);
    CREATE INDEX IF NOT EXISTS idx_transfers_to_asset ON transfers(to_asset_id);
  `);

  const incomeColumns = db.getAllSync<{ name: string }>('PRAGMA table_info(income)');
  if (!incomeColumns.some((col) => col.name === 'asset_id')) {
    db.runSync('ALTER TABLE income ADD COLUMN asset_id TEXT');
  }

  const expenseColumns = db.getAllSync<{ name: string }>('PRAGMA table_info(expenses)');
  if (!expenseColumns.some((col) => col.name === 'asset_id')) {
    db.runSync('ALTER TABLE expenses ADD COLUMN asset_id TEXT');
  }

  return db;
}

export function closeDatabase(): void {
  if (db) {
    db.closeSync();
    db = null;
  }
}
