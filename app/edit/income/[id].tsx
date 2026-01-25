import { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../../constants';
import { useAppStore } from '../../../stores/useAppStore';
import { IncomeForm } from '../../../components/forms/IncomeForm';
import { useTheme } from '../../../contexts/ThemeContext';

export default function EditIncomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [initialData, setInitialData] = useState<{ amount: string; date: number; notes: string; assetId: string | null }>({
    amount: '',
    date: Date.now(),
    notes: '',
    assetId: null,
  });

  const income = useAppStore((state) => state.income);
  const deleteIncome = useAppStore((state) => state.deleteIncome);
  const loadIncome = useAppStore((state) => state.loadIncome);

  useEffect(() => {
    if (id && !isLoaded) {
      const inc = income.find((i) => i.id === id);
      if (inc) {
        setInitialData({
          amount: inc.amount.toString(),
          date: inc.date,
          notes: inc.notes || '',
          assetId: inc.assetId || null,
        });
        setIsLoaded(true);
      } else if (income.length > 0) {
        Alert.alert('Error', 'Income not found');
        router.back();
      }
    }
  }, [id, income, router, isLoaded]);

  const handleDelete = () => {
    Alert.alert('Delete Income', 'Are you sure you want to delete this income?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (id) {
            deleteIncome(id);
            loadIncome();
            router.back();
          }
        },
      },
    ]);
  };

  const handleSuccess = () => {
    loadIncome();
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Edit Income</Text>
        <View style={styles.placeholder} />
      </View>

      {isLoaded && (
        <IncomeForm
          key={id}
          id={id}
          initialAmount={initialData.amount}
          initialDate={initialData.date}
          initialNotes={initialData.notes}
          initialAssetId={initialData.assetId}
          onSuccess={handleSuccess}
          onCancel={() => router.back()}
        />
      )}

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Text style={[styles.deleteButtonText, { color: colors.danger }]} onPress={handleDelete}>
          Delete Income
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
