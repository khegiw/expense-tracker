import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useInitialize } from '../hooks/useInitialize';
import { ThemeProvider, useTheme } from '../contexts/ThemeContext';

function RootContent() {
  const { isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  useInitialize();

  return (
    <ThemeProvider>
      <RootContent />
    </ThemeProvider>
  );
}
