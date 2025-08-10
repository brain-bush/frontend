import type { Theme } from '../types';

/**
 * Sets the current theme by updating the `data-theme` attribute
 * on the root HTML element (`<html>`).
 *
 * This can be used to trigger CSS styles that depend on the `[data-theme]` selector.
 *
 * @param {Theme} theme - The theme to set (e.g., 'light' or 'dark').
 *
 * @example
 * setThemeDataset('dark');
 */
export const setThemeDataset = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
};
