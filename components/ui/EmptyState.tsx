import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  message: string;
  style?: ViewStyle;
}

export function EmptyState({ icon, message, style }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, style]}>
      <Ionicons name={icon} size={Layout.iconSize.xl} color={colors.textSecondary} />
      <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Layout.spacing.lg,
  },
  message: {
    marginTop: Layout.spacing.md,
    fontSize: Layout.fontSize.md,
    textAlign: 'center',
  },
});
