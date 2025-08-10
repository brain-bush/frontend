'use client';

import type { Theme } from '../types';
import { useCallback, useEffect } from 'react';
import { getPreferredTheme, setThemeDataset } from '../lib';
import { selectors, useAppDispatch, useAppSelector, actions } from '../model';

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

  useEffect(() => {
    const preferedTheme = getPreferredTheme();
    dispatch(actions.setTheme(preferedTheme));
  }, [dispatch]);

  useEffect(() => {
    setThemeDataset(theme);
  }, [theme]);

  const setTheme = useCallback(
    (theme: Theme) => {
      dispatch(actions.setTheme(theme));
    },
    [dispatch]
  );

  const toggleTheme = useCallback(() => {
    dispatch(actions.toggleTheme());
  }, [dispatch]);

  return { setTheme, toggleTheme, theme };
};
