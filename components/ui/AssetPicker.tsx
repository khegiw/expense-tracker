import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { useCurrency } from '../../hooks/useCurrency';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  label: string;
  value: string | null;
  onChange: (assetId: string | null) => void;
}

export function AssetPicker({ label, value, onChange }: Props) {
  const { colors } = useTheme();
  const assets = useAppStore((state) => state.assets);
  const { formatCurrency } = useCurrency();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        <Pressable
          style={[
            styles.option,
            { backgroundColor: colors.background, borderColor: colors.border },
            !value && { backgroundColor: colors.primary, borderColor: colors.primary },
          ]}
          onPress={() => onChange(null)}
        >
          <Ionicons
            name="close-circle-outline"
            size={Layout.iconSize.sm}
            color={!value ? colors.textInverse : colors.textSecondary}
          />
          <Text style={[styles.optionText, { color: !value ? colors.textInverse : colors.text }]}>None</Text>
        </Pressable>
        {assets.map((asset) => {
          const isSelected = value === asset.id;
          return (
            <Pressable
              key={asset.id}
              style={[
                styles.option,
                { backgroundColor: colors.background, borderColor: colors.border },
                isSelected && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => onChange(asset.id)}
            >
              <Ionicons
                name="wallet"
                size={Layout.iconSize.sm}
                color={isSelected ? colors.textInverse : colors.primary}
              />
              <View>
                <Text style={[styles.optionText, { color: isSelected ? colors.textInverse : colors.text }]}>
                  {asset.name}
                </Text>
                <Text
                  style={[
                    styles.optionBalance,
                    { color: isSelected ? colors.textInverse : colors.textSecondary, opacity: isSelected ? 0.8 : 1 },
                  ]}
                >
                  {formatCurrency(asset.value)}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
      {assets.length === 0 && (
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          No assets yet. Add assets in the Assets tab.
        </Text>
      )}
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
  scrollView: {
    flexGrow: 0,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.xs,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.md,
    borderWidth: 1,
    marginRight: Layout.spacing.sm,
  },
  optionText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '500',
  },
  optionBalance: {
    fontSize: Layout.fontSize.xs,
  },
  emptyText: {
    fontSize: Layout.fontSize.sm,
    fontStyle: 'italic',
    marginTop: Layout.spacing.xs,
  },
});
