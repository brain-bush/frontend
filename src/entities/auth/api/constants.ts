import { joinPaths } from '@/shared/lib';

export const AUTH_REDUCER_API_PATH = 'authApi';

export const AUTH_API_PATH_BASE_SEGMENT = 'auth';

const REGISTER_PATH = joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'register');

export const AUTH_API_PATHS = {
  OAUTH_LOGIN: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'login-oauth'),
  LOCAL_LOGIN: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'login'),
  REGISTER: {
    REGISTER: REGISTER_PATH,
    CONFIRM_EMAIL: joinPaths(REGISTER_PATH, 'confirm-email'),
    REQUEST_NEW_CODE: joinPaths(REGISTER_PATH, 'request-new-code'),
  },
  LOGOUT: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'logout'),
  REFRESH: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'refresh'),
} as const;
