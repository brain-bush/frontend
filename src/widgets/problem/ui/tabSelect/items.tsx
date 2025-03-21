import { ProblemDescription } from '../problemDescription';
import type { TabsProps } from 'antd';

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
];
