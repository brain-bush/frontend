'use client';

import type { Theme } from '../types';
import { useCallback, useEffect } from 'react';
import { getPreferredTheme, setThemeDataset, storageService } from '../lib';
import { selectors, useAppDispatch, useAppSelector, actions } from '../model';
import { LOCAL_STORAGE_KEYS } from '../constants';

/**
 * Custom React hook to manage the application's color theme.
 *
 * - Initializes the theme based on the user's OS preference.
 * - Synchronizes the theme with the DOM dataset attribute.
 * - Provides methods to set or toggle the theme via Redux.
 *
 * @returns {object} An object containing:
 *   - `theme` {Theme} — the current theme value ('light' | 'dark').
 *   - `setTheme` {(theme: Theme) => void} — function to explicitly set a theme.
 *   - `toggleTheme` {() => void} — function to toggle between light and dark themes.
 */
export const useTheme = () => {
  const dispatch = useAppDispatch();

  const theme = useAppSelector(selectors.getTheme) as Theme;

  // change dataset on page load depend on user's prefers
  useEffect(() => {
    const preferedTheme =
      (storageService.get(LOCAL_STORAGE_KEYS.THEME) as Theme | null) ||
      getPreferredTheme();
    setTheme(preferedTheme);
  }, [dispatch]);

  const onChangeTheme = useCallback((theme: Theme) => {
    setThemeDataset(theme);
    storageService.set(LOCAL_STORAGE_KEYS.THEME, theme);
  }, []);

  const setTheme = useCallback(
    (theme: Theme) => {
      dispatch(actions.setTheme(theme));
      onChangeTheme(theme);
    },
    [dispatch]
  );

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';

    dispatch(actions.setTheme(newTheme));
    onChangeTheme(newTheme);
  }, [dispatch, theme]);

  return { setTheme, toggleTheme, theme };
};
