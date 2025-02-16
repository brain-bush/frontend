import { z } from 'zod';
import {
  EMAIL_SETTINGS,
  NICKNAME_SETTINGS,
  PASSWORD_SETTINGS,
  IDENTIFIER_SETTINGS,
} from './constants';
import { getSymbolsWordWithNumber } from './lib';

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(
      IDENTIFIER_SETTINGS.MIN,
      `Минимум ${getSymbolsWordWithNumber(IDENTIFIER_SETTINGS.MIN)}`
    )
    .max(
      IDENTIFIER_SETTINGS.MAX,
      `Максимум ${getSymbolsWordWithNumber(IDENTIFIER_SETTINGS.MAX)}`
    )
    .refine((value) => {
      return (
        EMAIL_SETTINGS.REGEX.test(value) || NICKNAME_SETTINGS.REGEX.test(value)
      );
    }, 'Введите корректный email или логин'),

  password: z
    .string()
    .min(PASSWORD_SETTINGS.MIN, {
      message: `Минимум ${getSymbolsWordWithNumber(PASSWORD_SETTINGS.MIN)}`,
    })
    .max(PASSWORD_SETTINGS.MAX, {
      message: `Максимум ${getSymbolsWordWithNumber(PASSWORD_SETTINGS.MAX)}`,
    })
    .regex(PASSWORD_SETTINGS.REGEX, {
      message: `Пароль может содержать только буквы латинского алфавита (A-Z, a-z), цифры (0-9), а также специальные символы`,
    }),

  rememberMe: z.boolean(),
});
