import type { ContestsFilters } from '../types';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialState } from './initialState';
import { CONTEST_REDUCER_PATH } from './constants';
import { DEFAULT_CONTESTS_FILTERS } from '../constants';

const contestSlice = createSlice({
  name: CONTEST_REDUCER_PATH,
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<ContestsFilters>) => {
      state.contestsFilters = action.payload;
    },
    resetFilters: (state) => {
      state.contestsFilters = DEFAULT_CONTESTS_FILTERS;
    },
  },
  selectors: { getFilters: (state) => state.contestsFilters },
});

const { reducer: contestReducer, selectors, actions } = contestSlice;

export { contestReducer, selectors, actions };
