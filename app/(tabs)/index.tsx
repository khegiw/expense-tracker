import { StyleSheet, ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Layout } from '../../constants';
import { useCurrency } from '../../hooks/useCurrency';
import { CashPositionCard } from '../../components/home/CashPositionCard';
import { QuickActions } from '../../components/home/QuickActions';
import { RecentEntries } from '../../components/home/RecentEntries';
import { useTotalIncome, useTotalExpenses } from '../../stores/selectors';
import { useTheme } from '../../contexts/ThemeContext';

export default function HomeScreen() {
  const totalIncome = useTotalIncome();
  const totalExpenses = useTotalExpenses();
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <CashPositionCard />

        <View style={styles.row}>
          <View style={[styles.statBox, { backgroundColor: colors.card, shadowColor: colors.shadow }]}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Income</Text>
            <Text style={[styles.statValue, { color: colors.success }]}>
              {totalIncome > 0 ? formatCurrency(totalIncome) : 'No entries yet'}
            </Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.card, shadowColor: colors.shadow }]}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Expenses</Text>
            <Text style={[styles.statValue, { color: colors.danger }]}>
              {totalExpenses > 0 ? formatCurrency(totalExpenses) : 'No entries yet'}
            </Text>
          </View>
        </View>

        <QuickActions />

        <RecentEntries />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Layout.spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  statBox: {
    flex: 1,
    borderRadius: Layout.borderRadius.md,
    padding: Layout.spacing.lg,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statLabel: {
    fontSize: Layout.fontSize.sm,
    marginBottom: Layout.spacing.xs,
  },
  statValue: {
    fontSize: Layout.fontSize.lg,
    fontWeight: 'bold',
  },
});
