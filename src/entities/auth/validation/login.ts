import { z } from 'zod';
import { LOGIN_SETTINGS, PASSWORD_SETTINGS } from './constants';
import { getSymbolsWord } from './lib';

export const loginSchema = z.object({
  login: z
    .string()
    .min(LOGIN_SETTINGS.MIN, {
      message: `Логин должен содержать не менее ${LOGIN_SETTINGS.MIN} ${getSymbolsWord(LOGIN_SETTINGS.MIN)}`,
    })
    .max(LOGIN_SETTINGS.MAX, {
      message: `Логин должен содержать не более ${LOGIN_SETTINGS.MAX} ${getSymbolsWord(LOGIN_SETTINGS.MAX)}`,
    })
    .regex(LOGIN_SETTINGS.REGEX, {
      message: `Логин может содержать только цифры (0-9) и буквы латинского алфавита (A-Z, a-z)`,
    }),
  password: z
    .string()
    .min(PASSWORD_SETTINGS.MIN, {
      message: `Логин должен содержать не менее ${PASSWORD_SETTINGS.MIN} ${getSymbolsWord(PASSWORD_SETTINGS.MIN)}`,
    })
    .max(PASSWORD_SETTINGS.MAX, {
      message: `Логин должен содержать не более ${PASSWORD_SETTINGS.MAX} ${getSymbolsWord(PASSWORD_SETTINGS.MAX)}`,
    })
    .regex(PASSWORD_SETTINGS.REGEX, {
      message: `Пароль может содержать только буквы латинского алфавита (A-Z, a-z), цифры (0-9), а также специальные символы`,
    }),
});
