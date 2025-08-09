import { type Theme } from '../../../types';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: { theme: 'light' },
  reducers: {
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
  },
  selectors: {
    getTheme: (state) => state.theme,
  },
});

const { reducer: themeReducer, actions, selectors } = themeSlice;

export { themeReducer, actions, selectors };
