import type {
  OauthLoginRequest,
  OauthLoginResponse,
  LocalLoginRequest,
  LocalLoginResponse,
  RegisterRequest,
  ConfirmEmailRequest,
  ConfirmEmailResponse,
  RequestNewCodeRequest,
  RefreshResponse,
  RegisterResponse,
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
          url: AUTH_API_PATHS.OAUTH_LOGIN,
          method: METHODS.POST,
          body: credentials,
        }),
    }),
    localLogin: builder.mutation<LocalLoginResponse, LocalLoginRequest>({
      query: (credentials) =>
        createApiRequest({
          url: AUTH_API_PATHS.LOCAL_LOGIN,
          method: METHODS.POST,
          body: credentials,
        }),
    }),
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: ({
        confirmPassword,
        email,
        firstName,
        lastName,
        nickname,
        password,
      }) =>
        createApiRequest({
          url: AUTH_API_PATHS.REGISTER.INDEX,
          method: METHODS.POST,
          body: {
            confirmPassword,
            email,
            firstName,
            lastName,
            nickname,
            password,
          },
        }),
    }),
    confirmEmail: builder.mutation<ConfirmEmailResponse, ConfirmEmailRequest>({
      query: (credentials) =>
        createApiRequest({
          url: AUTH_API_PATHS.REGISTER.CONFIRM_EMAIL,
          method: METHODS.POST,
          body: credentials,
        }),
    }),
    requestNewCode: builder.mutation<void, RequestNewCodeRequest>({
      query: (credentials) =>
        createApiRequest({
          url: AUTH_API_PATHS.REGISTER.REQUEST_NEW_CODE,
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

const {
  oauthLogin,
  localLogin,
  logout,
  refresh,
  register,
  confirmEmail,
  requestNewCode,
} = authApi.endpoints;

const oauthLoginMutation = oauthLogin.initiate;
const localLoginMutation = localLogin.initiate;
const registerMutation = register.initiate;
const confirmEmailMutation = confirmEmail.initiate;
const requestNewCodeMutation = requestNewCode.initiate;
const refreshMutation = refresh.initiate;
const logoutMutation = logout.initiate;

export {
  oauthLoginMutation,
  localLoginMutation,
  logoutMutation,
  refreshMutation,
  registerMutation,
  confirmEmailMutation,
  requestNewCodeMutation,
};
