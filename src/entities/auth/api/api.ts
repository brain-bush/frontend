import type {
  OauthLoginRequest,
  OauthLoginResponse,
  RefreshResponse,
} from '../types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { AUTH_API_PATHS, AUTH_REDUCER_API_PATH } from './constants';
import { baseQueryWithReauth } from './baseQuery';
import { createApiRequest, METHODS } from '@/shared/api';

export const authApi = createApi({
  reducerPath: AUTH_REDUCER_API_PATH,
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    oauthLogin: builder.mutation<OauthLoginResponse, OauthLoginRequest>({
      query: (credentials) =>
        createApiRequest({
          url: AUTH_API_PATHS.LOGIN_OAUTH,
          method: METHODS.POST,
          body: credentials,
        }),
    }),
    logout: builder.mutation<void, void>({
      query: () =>
        createApiRequest({
          url: AUTH_API_PATHS.LOGOUT,
          method: METHODS.POST,
        }),
    }),
    refresh: builder.mutation<RefreshResponse, void>({
      query: () =>
        createApiRequest({
          url: AUTH_API_PATHS.REFRESH,
          method: METHODS.POST,
        }),
    }),
  }),
});

const { oauthLogin, logout, refresh } = authApi.endpoints;

const oauthLoginMutation = oauthLogin.initiate;
const logoutMutation = logout.initiate;
const refreshMutation = refresh.initiate;

export { oauthLoginMutation, logoutMutation, refreshMutation };
