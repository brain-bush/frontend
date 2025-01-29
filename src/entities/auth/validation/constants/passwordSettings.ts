import type { StringSettings } from '../types';

export const PASSWORD_SETTINGS: StringSettings = {
  MIN: 8,
  MAX: 32,
  REGEX: /^[A-Za-z0-9!@#$%^&*()_+{}[\]:;<>,.?~\\/-]+$/g,
};
