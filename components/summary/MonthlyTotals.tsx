import { View, Text, StyleSheet } from 'react-native';
import { Layout } from '../../constants';
import { useCurrency } from '../../hooks/useCurrency';
import { Card } from '../ui/Card';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  income: number;
  expenses: number;
  net: number;
}

export function MonthlyTotalsCard({ income, expenses, net }: Props) {
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();
  return (
    <Card>
      <Text style={[styles.title, { color: colors.text }]}>Monthly Totals</Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.text }]}>Income</Text>
        <Text style={[styles.value, { color: colors.success }]}>{formatCurrency(income)}</Text>
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.text }]}>Expenses</Text>
        <Text style={[styles.value, { color: colors.danger }]}>{formatCurrency(expenses)}</Text>
      </View>

      <View style={[styles.row, styles.totalRow]}>
        <Text style={[styles.label, { color: colors.text }]}>Net</Text>
        <Text style={[styles.value, styles.netValue, { color: net >= 0 ? colors.success : colors.danger }]}>
          {net >= 0 ? '+' : ''}{formatCurrency(net)}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    marginBottom: Layout.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Layout.spacing.xs,
  },
  totalRow: {
    borderTopWidth: 1,
    paddingTop: Layout.spacing.sm,
    marginTop: Layout.spacing.xs,
  },
  label: {
    fontSize: Layout.fontSize.md,
  },
  value: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  netValue: {
    fontSize: Layout.fontSize.lg,
  },
});
