import { format } from 'date-fns';
import { getCurrencyConfig } from '../constants/currencies';

export function formatCurrency(amount: number, currencyCode: string = 'IDR'): string {
  const config = getCurrencyConfig(currencyCode);
  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    minimumFractionDigits: config.code === 'IDR' || config.code === 'JPY' || config.code === 'KRW' || config.code === 'VND' ? 0 : 2,
    maximumFractionDigits: config.code === 'IDR' || config.code === 'JPY' || config.code === 'KRW' || config.code === 'VND' ? 0 : 2,
  }).format(amount);
}

export function formatDate(timestamp: number): string {
  return format(new Date(timestamp), 'MMM dd, yyyy');
}

export function formatRelativeDate(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return format(new Date(timestamp), 'EEEE');
  return formatDate(timestamp);
}
