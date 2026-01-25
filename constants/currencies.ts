export interface CurrencyConfig {
  code: string;
  name: string;
  locale: string;
  symbol: string;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'IDR', name: 'Indonesian Rupiah', locale: 'id-ID', symbol: 'Rp' },
  { code: 'USD', name: 'US Dollar', locale: 'en-US', symbol: '$' },
  { code: 'EUR', name: 'Euro', locale: 'de-DE', symbol: '€' },
  { code: 'GBP', name: 'British Pound', locale: 'en-GB', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', locale: 'ja-JP', symbol: '¥' },
  { code: 'CNY', name: 'Chinese Yuan', locale: 'zh-CN', symbol: '¥' },
  { code: 'KRW', name: 'South Korean Won', locale: 'ko-KR', symbol: '₩' },
  { code: 'SGD', name: 'Singapore Dollar', locale: 'en-SG', symbol: 'S$' },
  { code: 'MYR', name: 'Malaysian Ringgit', locale: 'ms-MY', symbol: 'RM' },
  { code: 'THB', name: 'Thai Baht', locale: 'th-TH', symbol: '฿' },
  { code: 'PHP', name: 'Philippine Peso', locale: 'en-PH', symbol: '₱' },
  { code: 'VND', name: 'Vietnamese Dong', locale: 'vi-VN', symbol: '₫' },
  { code: 'INR', name: 'Indian Rupee', locale: 'en-IN', symbol: '₹' },
  { code: 'AUD', name: 'Australian Dollar', locale: 'en-AU', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', locale: 'en-CA', symbol: 'C$' },
];

export function getCurrencyConfig(code: string): CurrencyConfig {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}
