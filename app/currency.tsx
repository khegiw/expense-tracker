import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../constants';
import { CURRENCIES } from '../constants/currencies';
import { useSettingsStore } from '../stores/useSettingsStore';
import { useTheme } from '../contexts/ThemeContext';

export default function CurrencyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const currency = useSettingsStore((state) => state.currency);
  const setCurrency = useSettingsStore((state) => state.setCurrency);

  const handleSelect = (code: string) => {
    setCurrency(code);
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Currency</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {CURRENCIES.map((item) => (
          <Pressable
            key={item.code}
            style={[styles.currencyItem, { backgroundColor: colors.card }]}
            onPress={() => handleSelect(item.code)}
          >
            <View style={styles.currencyInfo}>
              <Text style={[styles.currencySymbol, { color: colors.primary }]}>{item.symbol}</Text>
              <View>
                <Text style={[styles.currencyCode, { color: colors.text }]}>{item.code}</Text>
                <Text style={[styles.currencyName, { color: colors.textSecondary }]}>{item.name}</Text>
              </View>
            </View>
            {currency === item.code && (
              <Ionicons name="checkmark-circle" size={Layout.iconSize.lg} color={colors.primary} />
            )}
          </Pressable>
        ))}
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
    flex: 1,
    padding: Layout.spacing.md,
  },
  currencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.sm,
  },
  currencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.md,
  },
  currencySymbol: {
    fontSize: Layout.fontSize.xl,
    fontWeight: 'bold',
    width: 40,
    textAlign: 'center',
  },
  currencyCode: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  currencyName: {
    fontSize: Layout.fontSize.sm,
  },
});
