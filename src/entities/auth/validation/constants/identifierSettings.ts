import type { StringSettings } from '../types';
import { EMAIL_SETTINGS } from './emailSettings';
import { NICKNAME_SETTINGS } from './nicknameSettings';

export const IDENTIFIER_SETTINGS: StringSettings = {
  MIN: Math.min(NICKNAME_SETTINGS.MIN, EMAIL_SETTINGS.MIN),
  MAX: Math.max(NICKNAME_SETTINGS.MAX, EMAIL_SETTINGS.MAX),
  REGEX: new RegExp(''),
};
