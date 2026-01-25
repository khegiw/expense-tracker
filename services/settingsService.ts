import { getDatabase } from './database';

export function getSetting(key: string): string | null {
  const db = getDatabase();
  const result = db.getFirstSync<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key]);
  return result?.value ?? null;
}

export function setSetting(key: string, value: string): void {
  const db = getDatabase();
  db.runSync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value]);
}

export function getCurrency(): string {
  return getSetting('currency') ?? 'IDR';
}

export function setCurrency(currency: string): void {
  setSetting('currency', currency);
}

export function getTheme(): 'light' | 'dark' | 'system' {
  const theme = getSetting('theme');
  if (theme === 'light' || theme === 'dark' || theme === 'system') {
    return theme;
  }
  return 'system';
}

export function setTheme(theme: 'light' | 'dark' | 'system'): void {
  setSetting('theme', theme);
}
