import type { TabsProps } from 'antd';
import { ProblemDescription, ProblemSolutionsPanel } from '../../';
import styles from '../problemTabsPanel.module.scss';

export const tabsItems: TabsProps['items'] = [
  {
    key: '1',
    label: 'Описание',
    children: (
      <div className={styles.tabContainer}>
        <ProblemDescription />
      </div>
    ),
  },
  {
    key: '2',
    label: 'Отправленные решения',
    children: (
      <div className={styles.tabContainer}>
        <ProblemSolutionsPanel />
      </div>
    ),
  },
] as const;
