export type ColorScheme = 'light' | 'dark';
export type ThemePreference = 'light' | 'dark' | 'system';

const lightColors = {
  primary: '#2383e2',
  primaryHover: '#0b6bcb',
  secondary: '#91918e',
  success: '#0f7b6c',
  successLight: '#dbeddb',
  danger: '#eb5757',
  dangerLight: '#ffe2dd',
  warning: '#cb912f',
  warningLight: '#fdecc8',

  background: '#ffffff',
  backgroundAlt: '#f7f6f3',
  backgroundHover: '#efefef',

  text: '#37352f',
  textSecondary: '#6b6b6b',
  textTertiary: '#9b9a97',
  textInverse: '#ffffff',

  border: '#e9e9e7',
  borderHover: '#d3d3d0',
  divider: '#e9e9e7',

  card: '#ffffff',
  cardHover: '#fafafa',

  shadow: 'rgba(15, 15, 15, 0.1)',
  shadowMedium: 'rgba(15, 15, 15, 0.15)',

  incomeBackground: '#dbeddb',
  incomeForeground: '#0f7b6c',
  expenseBackground: '#ffe2dd',
  expenseForeground: '#eb5757',
};

const darkColors = {
  primary: '#529cca',
  primaryHover: '#6eb3db',
  secondary: '#9b9a97',
  success: '#4dab9a',
  successLight: '#1e3a34',
  danger: '#ff6f6f',
  dangerLight: '#4d2c2a',
  warning: '#e9a74f',
  warningLight: '#4a3c23',

  background: '#191919',
  backgroundAlt: '#202020',
  backgroundHover: '#2f2f2f',

  text: '#e6e6e4',
  textSecondary: '#9b9a97',
  textTertiary: '#6b6b6b',
  textInverse: '#191919',

  border: '#373737',
  borderHover: '#4a4a4a',
  divider: '#2d2d2d',

  card: '#252525',
  cardHover: '#2d2d2d',

  shadow: 'rgba(0, 0, 0, 0.3)',
  shadowMedium: 'rgba(0, 0, 0, 0.4)',

  incomeBackground: '#1e3a34',
  incomeForeground: '#4dab9a',
  expenseBackground: '#4d2c2a',
  expenseForeground: '#ff6f6f',
};

export const ThemeColors = {
  light: lightColors,
  dark: darkColors,
};

export type ThemeColorsType = typeof lightColors;

export const Colors = lightColors;
