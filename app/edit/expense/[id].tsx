import { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../../constants';
import { useAppStore } from '../../../stores/useAppStore';
import { ExpenseForm } from '../../../components/forms/ExpenseForm';
import { useTheme } from '../../../contexts/ThemeContext';

export default function EditExpenseScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [initialData, setInitialData] = useState<{ amount: string; date: number; categoryId: string; notes: string; assetId: string | null }>({
    amount: '',
    date: Date.now(),
    categoryId: '',
    notes: '',
    assetId: null,
  });

  const expenses = useAppStore((state) => state.expenses);
  const deleteExpense = useAppStore((state) => state.deleteExpense);
  const loadExpenses = useAppStore((state) => state.loadExpenses);

  useEffect(() => {
    if (id && !isLoaded) {
      const expense = expenses.find((e) => e.id === id);
      if (expense) {
        setInitialData({
          amount: expense.amount.toString(),
          date: expense.date,
          categoryId: expense.categoryId,
          notes: expense.notes || '',
          assetId: expense.assetId || null,
        });
        setIsLoaded(true);
      } else if (expenses.length > 0) {
        Alert.alert('Error', 'Expense not found');
        router.back();
      }
    }
  }, [id, expenses, router, isLoaded]);

  const handleDelete = () => {
    Alert.alert('Delete Expense', 'Are you sure you want to delete this expense?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (id) {
            deleteExpense(id);
            loadExpenses();
            router.back();
          }
        },
      },
    ]);
  };

  const handleSuccess = () => {
    loadExpenses();
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Edit Expense</Text>
        <View style={styles.placeholder} />
      </View>

      {isLoaded && (
        <ExpenseForm
          key={id}
          id={id}
          initialAmount={initialData.amount}
          initialDate={initialData.date}
          initialCategoryId={initialData.categoryId}
          initialNotes={initialData.notes}
          initialAssetId={initialData.assetId}
          onSuccess={handleSuccess}
          onCancel={() => router.back()}
        />
      )}

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Text style={[styles.deleteButtonText, { color: colors.danger }]} onPress={handleDelete}>
          Delete Expense
        </Text>
      </View>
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
  footer: {
    padding: Layout.spacing.lg,
    borderTopWidth: 1,
    marginTop: 'auto',
  },
  deleteButtonText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
});
