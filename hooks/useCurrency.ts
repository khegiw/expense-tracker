import { useSettingsStore } from '../stores/useSettingsStore';
import { formatCurrency as formatCurrencyUtil } from '../utils/formatters';

export function useCurrency() {
  const currency = useSettingsStore((state) => state.currency);

  const formatCurrency = (amount: number) => {
    return formatCurrencyUtil(amount, currency);
  };

  return { currency, formatCurrency };
}
