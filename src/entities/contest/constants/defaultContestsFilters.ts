import type { ContestsFilters } from '../types';

export const DEFAULT_CONTESTS_FILTERS = {
  search: '',
  date: { start: null, end: null },
} satisfies ContestsFilters;
