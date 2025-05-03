import type { TabsProps } from 'antd';
import { ProblemDescription } from '../../problemDescription';
import { ProblemSolutionsPanel } from '../../problemSolutionsPanel';

import styles from '../problemTabsPanel.module.scss';

export const tabsItems: TabsProps['items'] = [
  {
    key: 'description',
    label: 'Описание',
    children: (
      <div className={styles.tabContainer}>
        <ProblemDescription />
      </div>
    ),
  },
  {
    key: 'solutions',
    label: 'Отправленные решения',
    children: (
      <div className={styles.tabContainer}>
        <ProblemSolutionsPanel />
      </div>
    ),
  },
] as const;
