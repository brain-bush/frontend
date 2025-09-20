import { isProduction, SERVER_URL } from '../constants';
import { joinPaths } from '../lib';

export const METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

const URL_PREFIX = {
  HTTP: isProduction ? 'https://' : 'http://',
  WS: isProduction ? 'wss://' : 'ws://',
} as const;

export const API_VERSION = 'v1';

export const API_PREFIX = 'api';

export const BASE_API_SEGMENT = joinPaths(SERVER_URL, API_PREFIX, API_VERSION);

export const BASE_API_URL = URL_PREFIX.HTTP + BASE_API_SEGMENT;

export const BASE_WS_API_URL = URL_PREFIX.WS + BASE_API_SEGMENT;
