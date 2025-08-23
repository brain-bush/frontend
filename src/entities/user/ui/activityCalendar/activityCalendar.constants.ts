import type { ThemeInput, DayIndex, Labels } from 'react-activity-calendar';

export const THEME: ThemeInput = {
  light: [
    'var(--neutral-4)',
    'var(--blue-1)',
    'var(--blue-3)',
    'var(--blue-5)',
    'var(--blue-6)',
  ],
  dark: [
    'var(--neutral-4)',
    'var(--blue-1)',
    'var(--blue-3)',
    'var(--blue-5)',
    'var(--blue-6)',
  ],
};

export const WEEK_START: DayIndex = 0;

export const MAX_LEVEL = 4;

export const LABELS: Labels = {
  months: [
    'Янв',
    'Фев',
    'Мар',
    'Апр',
    'Май',
    'Июн',
    'Июл',
    'Авг',
    'Сен',
    'Окт',
    'Ноя',
    'Дек',
  ],
  legend: {
    less: 'Меньше',
    more: 'Больше',
  },
  weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
};
