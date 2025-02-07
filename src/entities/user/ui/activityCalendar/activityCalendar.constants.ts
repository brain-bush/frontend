import type { ThemeInput, DayIndex, Labels } from 'react-activity-calendar';

export const THEME: ThemeInput = {
  light: ['#D9D9D9', '#BEE4C7', '#4CAF50', '#66BB6A', '#17B541'],
  dark: ['#585858', '#A0D89B', '#4CAF50', '#66BB6A', '#17B541'],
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
