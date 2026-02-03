import { useColorScheme } from 'react-native';
import type { ThemeVariant } from './types';

/**
 * Returns the current system/app color scheme for use with the date time picker.
 * Use this when you want the picker to explicitly follow the current theme and
 * re-render when the user switches light/dark mode.
 *
 * @example
 * const { themeVariant } = useDateTimePickerTheme();
 * <DateTimePicker themeVariant={themeVariant} ... />
 *
 * For theme-responsive behavior without re-renders on scheme change, omit
 * themeVariant or pass themeVariant="system" and the native picker will follow system.
 */
export function useDateTimePickerTheme(): {
  themeVariant: 'light' | 'dark';
  isDark: boolean;
} {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  return {
    themeVariant: isDark ? 'dark' : 'light',
    isDark,
  };
}

/**
 * Resolves ThemeVariant to the value expected by the native iOS picker.
 * 'system' or undefined -> undefined (native uses system appearance).
 */
export function resolveThemeVariant(
  themeVariant?: ThemeVariant,
): 'light' | 'dark' | undefined {
  if (themeVariant == null || themeVariant === 'system') {
    return undefined;
  }
  return themeVariant;
}
