import { MD3LightTheme, MD3Theme } from 'react-native-paper';
import { colors } from './colors';

export const paperTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    tertiary: colors.accent,
    background: colors.background,
    surface: colors.secondary,
    surfaceVariant: colors.border,
    outline: colors.border,
    onPrimary: '#FFFFFF',
    onSecondary: colors.textPrimary,
    onSurface: colors.textPrimary,
    onBackground: colors.textPrimary,
  },
  fonts: {
    ...MD3LightTheme.fonts,
  },
};
