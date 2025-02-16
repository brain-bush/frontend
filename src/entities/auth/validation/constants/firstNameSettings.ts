import type { StringSettings } from '../types';

export const FIRST_NAME_SETTINGS: StringSettings = {
  MIN: 2,
  MAX: 20,
  REGEX: /^[A-Za-zА-Яа-яёЁ'-]+$/g,
};
