import type { ContestState } from '../types';

export const initialState: ContestState = {
  contestsFilters: {
    search: '',
    date: { start: null, end: null },
  },
};
