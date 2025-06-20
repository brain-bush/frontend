import { z } from "zod";
import { PASSWORD_SETTINGS } from "../constants";
import { getSymbolsWordWithNumber } from "../lib";

export const passwordSchemaField = z
  .string()
  .min(PASSWORD_SETTINGS.MIN, {
    message: `Минимум ${getSymbolsWordWithNumber(PASSWORD_SETTINGS.MIN)}`,
  })
  .max(PASSWORD_SETTINGS.MAX, {
    message: `Максимум ${getSymbolsWordWithNumber(PASSWORD_SETTINGS.MAX)}`,
  })
  .regex(PASSWORD_SETTINGS.REGEX, {
    message: `Пароль может содержать только буквы латинского алфавита (A-Z, a-z), цифры (0-9), а также специальные символы`,
  });
