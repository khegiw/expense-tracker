import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { Layout } from '../constants';
import type { ThemePreference } from '../constants/colors';

const themeOptions: { value: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap; description: string }[] = [
  { value: 'light', label: 'Light', icon: 'sunny', description: 'Always use light theme' },
  { value: 'dark', label: 'Dark', icon: 'moon', description: 'Always use dark theme' },
  { value: 'system', label: 'System', icon: 'phone-portrait', description: 'Match device settings' },
];

export default function ThemeScreen() {
  const router = useRouter();
  const { colors, themePreference, setTheme } = useTheme();

  const handleSelect = (value: ThemePreference) => {
    setTheme(value);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Theme</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {themeOptions.map((option) => (
          <Pressable
            key={option.value}
            style={[
              styles.optionItem,
              { backgroundColor: colors.card, borderColor: colors.border },
              themePreference === option.value && { borderColor: colors.primary, borderWidth: 2 },
            ]}
            onPress={() => handleSelect(option.value)}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.backgroundAlt }]}>
              <Ionicons name={option.icon} size={Layout.iconSize.lg} color={colors.primary} />
            </View>
            <View style={styles.optionInfo}>
              <Text style={[styles.optionLabel, { color: colors.text }]}>{option.label}</Text>
              <Text style={[styles.optionDescription, { color: colors.textSecondary }]}>
                {option.description}
              </Text>
            </View>
            {themePreference === option.value && (
              <Ionicons name="checkmark-circle" size={Layout.iconSize.lg} color={colors.primary} />
            )}
          </Pressable>
        ))}

        <View style={[styles.previewSection, { backgroundColor: colors.card }]}>
          <Text style={[styles.previewTitle, { color: colors.text }]}>Preview</Text>
          <View style={styles.previewCards}>
            <View style={[styles.previewCard, { backgroundColor: colors.incomeBackground }]}>
              <Text style={[styles.previewCardText, { color: colors.incomeForeground }]}>Income</Text>
            </View>
            <View style={[styles.previewCard, { backgroundColor: colors.expenseBackground }]}>
              <Text style={[styles.previewCardText, { color: colors.expenseForeground }]}>Expense</Text>
            </View>
          </View>
        </View>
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
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.sm,
    borderWidth: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: Layout.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.md,
  },
  optionInfo: {
    flex: 1,
  },
  optionLabel: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  optionDescription: {
    fontSize: Layout.fontSize.sm,
    marginTop: 2,
  },
  previewSection: {
    marginTop: Layout.spacing.lg,
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
  },
  previewTitle: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    marginBottom: Layout.spacing.md,
  },
  previewCards: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
  },
  previewCard: {
    flex: 1,
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    alignItems: 'center',
  },
  previewCardText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});
