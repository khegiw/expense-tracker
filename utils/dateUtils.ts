import { format } from 'date-fns';

export function getMonthStart(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), 1).getTime();
}

export function getMonthEnd(date: Date): number {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth(), lastDay, 23, 59, 59).getTime();
}

export function getPreviousMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}
