import type { Tabs } from '@/shared/types';

export const CONTESTS_TABS: Tabs = {
  AVAILABLE: {
    key: 'available',
    label: 'Доступные',
  },
  ENDED: {
    key: 'ended',
    label: 'Завершённые',
  },
  HISTORY: {
    key: 'history',
    label: 'Моя история',
  },
} as const;
