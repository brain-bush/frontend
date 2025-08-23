import type { Theme } from '../types';
import { isBrowser } from './isBrowser';

/**
 * Detects the user's preferred color scheme based on the OS setting
 * using the `prefers-color-scheme` media query.
 *
 * @param {(theme: Theme) => void} [callback] - Optional callback that will be invoked with the detected theme.
 * @returns {'light' | 'dark'} - The detected theme (`light` or `dark`).
 *
 * @example
 * // Get the theme without a callback
 * const theme = getPreferredTheme();
 *
 * @example
 * // Get the theme and run a callback
 * getPreferredTheme((theme) => {
 *   console.log(User's preferred theme: ${theme});
 * });
 */
// eslint-disable-next-line no-unused-vars
export const getPreferredTheme = (callback?: (theme: Theme) => void): Theme => {
  if (!isBrowser() || !window.matchMedia) {
    return 'light';
  }

  const userPrefersDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;
  const preferredTheme: Theme = userPrefersDark ? 'dark' : 'light';

  callback?.(preferredTheme);
  return preferredTheme;
};
