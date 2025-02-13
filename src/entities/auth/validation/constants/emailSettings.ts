import type { StringSettings } from '../types';

export const EMAIL_SETTINGS: StringSettings = {
  MIN: 7,
  MAX: 32,
  REGEX: /\S+@\S+\.\S+/,
};
