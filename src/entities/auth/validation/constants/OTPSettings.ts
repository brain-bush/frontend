import type { StringSettings } from '../types';

export const OTP_SETTINGS: StringSettings = {
  MIN: 6,
  MAX: 6,
  REGEX: new RegExp(`^[0-9]{6}$`),
};
