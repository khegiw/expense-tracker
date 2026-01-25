import { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../constants';
import { getMonthlyTotals, getExpensesByCategory, getPreviousMonthTotals, type MonthlyTotals } from '../services/summaryService';
import { formatMonthYear } from '../utils/dateUtils';
import { MonthlyTotalsCard } from '../components/summary/MonthlyTotals';
import { TrendComparison } from '../components/summary/TrendComparison';
import { CategoryBreakdownCard } from '../components/summary/CategoryBreakdown';
import { EmptyState } from '../components/ui/EmptyState';
import { useTheme } from '../contexts/ThemeContext';

export default function SummaryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [currentDate] = useState(new Date());
  const [totals, setTotals] = useState<MonthlyTotals | null>(null);
  const [previousTotals, setPreviousTotals] = useState<MonthlyTotals | null>(null);
  const [breakdown, setBreakdown] = useState<Array<{ categoryId: string; categoryName: string; total: number; percentage: number }>>([]);

  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const current = getMonthlyTotals(year, month);
    const previous = getPreviousMonthTotals(year, month);
    const categoryData = getExpensesByCategory(year, month);

    setTotals(current);
    setPreviousTotals(previous);
    setBreakdown(categoryData);
  }, [currentDate]);

  if (!totals) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
        <EmptyState icon="pie-chart-outline" message="Loading summary..." />
      </SafeAreaView>
    );
  }

  const hasData = totals.income > 0 || totals.expenses > 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Summary</Text>
        <View style={styles.placeholder} />
      </View>
      <ScrollView style={styles.content}>
        <Text style={[styles.monthTitle, { color: colors.text }]}>{formatMonthYear(currentDate)}</Text>

        {hasData ? (
          <>
            <MonthlyTotalsCard {...totals} />
            <TrendComparison
              currentIncome={totals.income}
              previousIncome={previousTotals?.income || 0}
              currentExpenses={totals.expenses}
              previousExpenses={previousTotals?.expenses || 0}
            />
            <CategoryBreakdownCard breakdown={breakdown} />
          </>
        ) : (
          <EmptyState icon="document-outline" message="No data for this month yet" />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: Layout.spacing.xs,
  },
  title: {
    fontSize: Layout.fontSize.lg,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 32,
  },
  content: {
    padding: Layout.spacing.md,
  },
  monthTitle: {
    fontSize: Layout.fontSize.xl,
    fontWeight: 'bold',
    marginBottom: Layout.spacing.lg,
  },
});
