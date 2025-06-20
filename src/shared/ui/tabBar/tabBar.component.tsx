import type { TabBarProps } from './tabBar.types';
import { TabBarConfigProvider } from './tabBar.providers';
import { Tabs } from 'antd';
import { cn } from '../../lib';
import styles from './tabBar.module.scss';

export const TabBar = ({ className, ...props }: TabBarProps) => {
  return (
    <TabBarConfigProvider>
      <div className={cn(styles.container, className)}>
        <div className={styles.tabBarBg} />
        <Tabs type="card" {...props} />
      </div>
    </TabBarConfigProvider>
  );
};
