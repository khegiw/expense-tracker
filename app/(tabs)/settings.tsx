import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
}

export default function SettingsScreen() {
  const { colors, themePreference } = useTheme();

  const themeLabel = themePreference === 'system' ? 'System' : themePreference === 'dark' ? 'Dark' : 'Light';

  function MenuItem({ icon, title, subtitle, onPress }: MenuItemProps) {
    return (
      <TouchableOpacity
        style={[styles.menuItem, { backgroundColor: colors.card, shadowColor: colors.shadow }]}
        onPress={onPress}
      >
        <View style={styles.menuItemContent}>
          <Ionicons name={icon} size={Layout.iconSize.md} color={colors.primary} />
          <View style={styles.menuItemTextContainer}>
            <Text style={[styles.menuItemText, { color: colors.text }]}>{title}</Text>
            {subtitle && <Text style={[styles.menuItemSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={Layout.iconSize.md} color={colors.textSecondary} />
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <ScrollView>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>MANAGEMENT</Text>
          <MenuItem icon="folder-outline" title="Categories / Pockets" onPress={() => router.push('/categories')} />
          <MenuItem icon="pie-chart-outline" title="Summary" onPress={() => router.push('/summary')} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>SETTINGS</Text>
          <MenuItem icon="cash-outline" title="Currency" onPress={() => router.push('/currency')} />
          <MenuItem icon="color-palette-outline" title="Theme" subtitle={themeLabel} onPress={() => router.push('/theme')} />
          <MenuItem icon="information-circle-outline" title="About" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginTop: Layout.spacing.lg,
    paddingHorizontal: Layout.spacing.md,
  },
  sectionTitle: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.sm,
    marginLeft: Layout.spacing.sm,
  },
  menuItem: {
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemTextContainer: {
    marginLeft: Layout.spacing.md,
  },
  menuItemText: {
    fontSize: Layout.fontSize.md,
  },
  menuItemSubtitle: {
    fontSize: Layout.fontSize.sm,
    marginTop: 2,
  },
});
