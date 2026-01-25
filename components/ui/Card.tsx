import { View } from 'react-native';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  children: React.ReactNode;
}

export function Card({ children }: Props) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        backgroundColor: colors.card,
        borderRadius: Layout.borderRadius.md,
        padding: Layout.spacing.lg,
        marginBottom: Layout.spacing.md,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      {children}
    </View>
  );
}
