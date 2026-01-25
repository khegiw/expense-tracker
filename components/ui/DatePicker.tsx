import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  label: string;
  value: number;
  onChange: (timestamp: number) => void;
}

export function DatePicker({ label, value, onChange }: Props) {
  const { colors } = useTheme();
  const handlePress = () => {
    onChange(Date.now());
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <Pressable style={[styles.pressable, { backgroundColor: colors.background, borderColor: colors.border }]} onPress={handlePress}>
        <Text style={[styles.dateText, { color: colors.text }]}>{format(value, 'MMM dd, yyyy')}</Text>
        <Ionicons name="calendar-outline" size={Layout.iconSize.md} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.xs,
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: Layout.borderRadius.md,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.md,
  },
  dateText: {
    fontSize: Layout.fontSize.md,
  },
});
