import type { TabsProps } from 'antd';
import { ProblemDescription } from '../../problemDescription';

export const tabsItems: TabsProps['items'] = [
  {
    key: '1',
    label: 'Описание',
    children: <ProblemDescription />,
  },
  {
    key: '2',
    label: 'Отправленные решения',
    children: 'Вставить компонент отправленные решения сюда',
  },
] as const;
