import { Text, StyleSheet } from 'react-native';
import { Layout } from '../../constants';
import { useCurrency } from '../../hooks/useCurrency';
import { Card } from '../ui/Card';
import { useCashPosition } from '../../stores/selectors';
import { useTheme } from '../../contexts/ThemeContext';

export function CashPositionCard() {
  const cashPosition = useCashPosition();
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();
  const isPositive = cashPosition >= 0;

  return (
    <Card>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Total Asset Position</Text>
      <Text style={[styles.amount, { color: isPositive ? colors.success : colors.danger }]}>
        {formatCurrency(cashPosition)}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: Layout.fontSize.sm,
    marginBottom: Layout.spacing.xs,
  },
  amount: {
    fontSize: Layout.fontSize.xxl,
    fontWeight: 'bold',
  },
});
