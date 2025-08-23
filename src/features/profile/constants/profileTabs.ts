import type { Tab } from '@/shared/types';

export const PROFILE_TABS: Record<string, Tab> = {
  CONTESTS: {
    key: 'contests',
    label: 'Соревнования',
  },
  PROBLEMS: {
    key: 'problems',
    label: 'Задачи',
  },
} as const;
