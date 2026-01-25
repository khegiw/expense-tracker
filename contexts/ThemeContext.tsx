import { createContext, useContext, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeColors, ThemeColorsType, ColorScheme, ThemePreference } from '../constants/colors';
import { useSettingsStore } from '../stores/useSettingsStore';

interface ThemeContextType {
  theme: ColorScheme;
  colors: ThemeColorsType;
  themePreference: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const themePreference = useSettingsStore((s) => s.theme);
  const setThemePreference = useSettingsStore((s) => s.setTheme);

  const theme: ColorScheme =
    themePreference === 'system'
      ? (systemScheme || 'light')
      : themePreference;

  const colors = ThemeColors[theme];

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colors,
        themePreference,
        setTheme: setThemePreference,
        isDark: theme === 'dark',
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
