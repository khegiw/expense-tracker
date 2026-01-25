import { View, StyleSheet, Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

export function QuickActions() {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, { backgroundColor: colors.success }]}
        onPress={() => router.push('/add/income')}
      >
        <Ionicons name="add-circle" size={20} color="#ffffff" />
        <Text style={styles.buttonText}>Add Income</Text>
      </Pressable>

      <Pressable
        style={[styles.button, { backgroundColor: colors.danger }]}
        onPress={() => router.push('/add/expense')}
      >
        <Ionicons name="remove-circle" size={20} color="#ffffff" />
        <Text style={styles.buttonText}>Add Expense</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    gap: Layout.spacing.xs,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});
