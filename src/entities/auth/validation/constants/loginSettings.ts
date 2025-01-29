import type { StringSettings } from '../types';

export const LOGIN_SETTINGS: StringSettings = {
  MIN: 3,
  MAX: 16,
  REGEX: /^[A-Za-z0-9]+$/g,
};
