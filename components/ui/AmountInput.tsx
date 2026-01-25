import { TextInput, StyleSheet, Text, View } from 'react-native';
import { Layout } from '../../constants';
import { getCurrencyConfig } from '../../constants/currencies';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}

export function AmountInput({ label, value, onChangeText }: Props) {
  const { colors } = useTheme();
  const currency = useSettingsStore((state) => state.currency);
  const config = getCurrencyConfig(currency);
  const isZeroDecimal = ['IDR', 'JPY', 'KRW', 'VND'].includes(currency);

  const parseRawValue = (text: string): string => {
    return text.replace(/[^0-9.]/g, '');
  };

  const formatWithThousands = (rawValue: string): string => {
    if (!rawValue) return '';
    const parts = rawValue.split('.');
    const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (parts.length > 1) {
      return integerPart + '.' + parts[1];
    }
    return integerPart;
  };

  const handleChange = (text: string): void => {
    const raw = parseRawValue(text);
    const parts = raw.split('.');
    if (parts.length > 2) {
      onChangeText(parts[0] + '.' + parts.slice(1).join(''));
      return;
    }
    onChangeText(raw);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <Text style={[styles.currencySymbol, { color: colors.text }]}>{config.symbol}</Text>
        <TextInput
          style={[styles.input, { color: colors.text }]}
          value={formatWithThousands(value)}
          onChangeText={handleChange}
          placeholder={isZeroDecimal ? '0' : '0.00'}
          placeholderTextColor={colors.textSecondary}
          keyboardType="decimal-pad"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Layout.borderRadius.md,
    paddingHorizontal: Layout.spacing.md,
  },
  currencySymbol: {
    fontSize: Layout.fontSize.md,
    marginRight: Layout.spacing.xs,
  },
  input: {
    flex: 1,
    paddingVertical: Layout.spacing.md,
    fontSize: Layout.fontSize.md,
  },
});
