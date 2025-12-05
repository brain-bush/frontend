import { z } from 'zod';
import {
  NICKNAME_SETTINGS,
  EMAIL_SETTINGS,
  FIRST_NAME_SETTINGS,
  LAST_NAME_SETTINGS,
} from './constants';
import { getSymbolsWordWithNumber } from './lib';
import { passwordSchemaField } from './schemaFields';

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .min(FIRST_NAME_SETTINGS.MIN, {
        message: `Имя должно содержать не менее ${getSymbolsWordWithNumber(FIRST_NAME_SETTINGS.MIN)}`,
      })
      .max(FIRST_NAME_SETTINGS.MAX, {
        message: `Имя должно содержать не более ${getSymbolsWordWithNumber(FIRST_NAME_SETTINGS.MAX)}`,
      })
      .regex(FIRST_NAME_SETTINGS.REGEX, {
        message: `Имя может содержать только буквы и символы (апостроф, дефис)`,
      }),
    lastName: z
      .string()
      .min(LAST_NAME_SETTINGS.MIN, {
        message: `Фамилия должна содержать не менее ${getSymbolsWordWithNumber(LAST_NAME_SETTINGS.MIN)}`,
      })
      .max(LAST_NAME_SETTINGS.MAX, {
        message: `Фамилия должна содержать не более ${getSymbolsWordWithNumber(LAST_NAME_SETTINGS.MAX)}`,
      })
      .regex(LAST_NAME_SETTINGS.REGEX, {
        message: `Фамилия может содержать только буквы и символы (апостроф, дефис)`,
      }),
    nickname: z
      .string()
      .min(NICKNAME_SETTINGS.MIN, {
        message: `Логин должен содержать не менее ${getSymbolsWordWithNumber(NICKNAME_SETTINGS.MIN)}`,
      })
      .max(NICKNAME_SETTINGS.MAX, {
        message: `Логин должен содержать не более ${getSymbolsWordWithNumber(NICKNAME_SETTINGS.MAX)}`,
      })
      .regex(NICKNAME_SETTINGS.REGEX, {
        message: `Логин может содержать только цифры (0-9) и буквы латинского алфавита (A-Z, a-z)`,
      }),
    email: z
      .string()
      .min(EMAIL_SETTINGS.MIN, {
        message: `Email должен содержать не менее ${getSymbolsWordWithNumber(EMAIL_SETTINGS.MIN)}`,
      })
      .max(EMAIL_SETTINGS.MAX, {
        message: `Email должен содержать не более ${getSymbolsWordWithNumber(EMAIL_SETTINGS.MAX)}`,
      })
      .regex(EMAIL_SETTINGS.REGEX, {
        message: `Email должен быть в корректном формате (example@domain.com)`,
      }),
    password: passwordSchemaField,
    confirmPassword: z.string(),
    policy: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })
  .refine((data) => data.policy === true, {
    message: 'Необходимо принять политику',
    path: ['policy'],
  });
