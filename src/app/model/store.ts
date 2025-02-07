import { authApi, authReducer, AUTH_REDUCER_PATH } from '@/entities/auth';
import { userApi } from '@/entities/user';
import { combineReducers, configureStore } from '@reduxjs/toolkit';

const mainReducer = combineReducers({
  [AUTH_REDUCER_PATH]: authReducer,
  [authApi.reducerPath]: authApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
});

export const makeStore = () =>
  configureStore({
    reducer: mainReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(authApi.middleware, userApi.middleware),
  });
