import { Pressable, Text } from 'react-native';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  flex?: boolean;
}

export function Button({ title, onPress, variant = 'primary', disabled = false, flex = false }: Props) {
  const { colors } = useTheme();

  const isPrimary = variant === 'primary';

  return (
    <Pressable
      style={[
        {
          paddingVertical: Layout.spacing.md,
          paddingHorizontal: Layout.spacing.lg,
          borderRadius: Layout.borderRadius.md,
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 100,
          backgroundColor: isPrimary ? colors.primary : colors.backgroundAlt,
          borderWidth: isPrimary ? 0 : 1,
          borderColor: colors.border,
        },
        flex && { flex: 1 },
        disabled && { opacity: 0.5 },
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text
        style={{
          fontSize: Layout.fontSize.md,
          fontWeight: '600',
          color: isPrimary ? colors.textInverse : colors.text,
        }}
        numberOfLines={1}
      >
        {title}
      </Text>
    </Pressable>
  );
}
