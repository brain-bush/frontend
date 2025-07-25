import type { Tab } from '@/shared/types';

export const CONTESTS_TABS: Record<string, Tab> = {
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
  RATING: {
    key: 'rating',
    label: 'Рейтинг',
  },
} as const;
