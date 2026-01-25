import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useCurrency } from '../../hooks/useCurrency';
import { Card } from '../ui/Card';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  currentIncome: number;
  previousIncome: number;
  currentExpenses: number;
  previousExpenses: number;
}

export function TrendComparison({
  currentIncome,
  previousIncome,
  currentExpenses,
  previousExpenses,
}: Props) {
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();
  const incomeDiff = currentIncome - previousIncome;
  const expenseDiff = currentExpenses - previousExpenses;

  return (
    <Card>
      <Text style={[styles.title, { color: colors.text }]}>vs Previous Month</Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.text }]}>Income</Text>
        <View style={styles.changeContainer}>
          <Ionicons
            name={incomeDiff >= 0 ? 'arrow-up' : 'arrow-down'}
            size={16}
            color={incomeDiff >= 0 ? colors.success : colors.danger}
          />
          <Text style={[styles.change, { color: incomeDiff >= 0 ? colors.success : colors.danger }]}>
            {incomeDiff >= 0 ? '+' : ''}{formatCurrency(incomeDiff)}
          </Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.text }]}>Expenses</Text>
        <View style={styles.changeContainer}>
          <Ionicons
            name={expenseDiff >= 0 ? 'arrow-up' : 'arrow-down'}
            size={16}
            color={expenseDiff >= 0 ? colors.danger : colors.success}
          />
          <Text style={[styles.change, { color: expenseDiff >= 0 ? colors.danger : colors.success }]}>
            {expenseDiff >= 0 ? '+' : ''}{formatCurrency(expenseDiff)}
          </Text>
        </View>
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
  label: {
    fontSize: Layout.fontSize.md,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.xs,
  },
  change: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});
