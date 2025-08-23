import type { TabBarProps } from './tabBar.types';
import { Tabs } from 'antd';
import { cn } from '../../lib';
import styles from './tabBar.module.scss';

export const TabBar = ({ className, ...props }: TabBarProps) => {
  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.tabBarBg} />
      <Tabs type="card" {...props} />
    </div>
  );
};
