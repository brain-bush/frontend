'use client';

import type { ThemeSwitcherProps } from './themeSwitcher.types';
import { MoonFilled, SunFilled } from '@ant-design/icons';
import { useTheme } from '../../hooks';
import { cn } from '../../lib';
import styles from './themeSwitcher.module.scss';

export const ThemeSwitcher = ({ className, ...props }: ThemeSwitcherProps) => {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  return (
    <button
      aria-label="Переключить тему приложения"
      onClick={toggleTheme}
      className={cn(styles.button, className)}
      {...props}>
      <ul className={styles.itemsContainer}>
        <li className={cn(styles.item, !isDark && styles.active)}>
          <SunFilled />
        </li>
        <li className={cn(styles.item, isDark && styles.active)}>
          <MoonFilled />
        </li>
        <div className={cn(styles.slider, isDark && styles.right)} />
      </ul>
    </button>
  );
};
