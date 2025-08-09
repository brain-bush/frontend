import { THEME_REDUCER_PATH, themeReducer } from '@/shared/model';
import { authApi, authReducer, AUTH_REDUCER_PATH } from '@/entities/auth';
import {
  contestApi,
  contestReducer,
  CONTEST_REDUCER_PATH,
} from '@/entities/contest';
import { problemApi } from '@/entities/problem';
import { userApi } from '@/entities/user';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authListeners } from './listeners';

const mainReducer = combineReducers({
  [THEME_REDUCER_PATH]: themeReducer,
  [AUTH_REDUCER_PATH]: authReducer,
  [authApi.reducerPath]: authApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  [problemApi.reducerPath]: problemApi.reducer,
  [CONTEST_REDUCER_PATH]: contestReducer,
  [contestApi.reducerPath]: contestApi.reducer,
});

export const makeStore = () =>
  configureStore({
    reducer: mainReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        authApi.middleware,
        userApi.middleware,
        problemApi.middleware,
        contestApi.middleware,
        authListeners.middleware
      ),
  });
