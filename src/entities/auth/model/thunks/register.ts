import type { RegisterRequest } from '../../types';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AUTH_REDUCER_PATH } from '../constants';
import { registerMutation, AUTH_API_PATHS } from '../../api';
import { joinPaths } from '@/shared/lib';

export const register = createAsyncThunk(
  joinPaths(AUTH_REDUCER_PATH, AUTH_API_PATHS.REGISTER.REGISTER),
  async (credentials: RegisterRequest, { rejectWithValue, dispatch }) => {
    try {
      const { error, data } = await dispatch(registerMutation(credentials));

      if (error) {
        return rejectWithValue(error);
      }
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
