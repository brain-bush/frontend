import { authApi, authReducer, AUTH_REDUCER_PATH } from '@/entities/auth';
import { problemApi } from '@/entities/problem';
import { userApi } from '@/entities/user';
import { combineReducers, configureStore } from '@reduxjs/toolkit';

const mainReducer = combineReducers({
  [AUTH_REDUCER_PATH]: authReducer,
  [authApi.reducerPath]: authApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  [problemApi.reducerPath]: problemApi.reducer,
});

export const makeStore = () =>
  configureStore({
    reducer: mainReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        authApi.middleware,
        userApi.middleware,
        problemApi.middleware
      ),
  });
