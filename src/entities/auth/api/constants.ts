import { joinPaths } from '@/shared/lib';

export const AUTH_REDUCER_API_PATH = 'authApi';

export const AUTH_API_PATH_BASE_SEGMENT = 'auth';

export const AUTH_API_PATHS = {
  LOGIN: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'login'),
  LOGOUT: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'logout'),
  REFRESH: joinPaths(AUTH_API_PATH_BASE_SEGMENT, 'refresh'),
} as const;
