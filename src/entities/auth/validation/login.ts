import { z } from 'zod';
import { LOGIN_SETTINGS, PASSWORD_SETTINGS } from './constants';
import { getSymbolsWordWithNumber } from './lib';

export const loginSchema = z.object({
  login: z
    .string()
    .min(LOGIN_SETTINGS.MIN, {
      message: `Логин должен содержать не менее ${getSymbolsWordWithNumber(LOGIN_SETTINGS.MIN)}`,
    })
    .max(LOGIN_SETTINGS.MAX, {
      message: `Логин должен содержать не более ${getSymbolsWordWithNumber(LOGIN_SETTINGS.MAX)}`,
    })
    .regex(LOGIN_SETTINGS.REGEX, {
      message: `Логин может содержать только цифры (0-9) и буквы латинского алфавита (A-Z, a-z)`,
    }),
  password: z
    .string()
    .min(PASSWORD_SETTINGS.MIN, {
      message: `Пароль должен содержать не менее ${getSymbolsWordWithNumber(PASSWORD_SETTINGS.MIN)}`,
    })
    .max(PASSWORD_SETTINGS.MAX, {
      message: `Пароль должен содержать не более ${getSymbolsWordWithNumber(PASSWORD_SETTINGS.MAX)}`,
    })
    .regex(PASSWORD_SETTINGS.REGEX, {
      message: `Пароль может содержать только буквы латинского алфавита (A-Z, a-z), цифры (0-9), а также специальные символы`,
    }),
});
