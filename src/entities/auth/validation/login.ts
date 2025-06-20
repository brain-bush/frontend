import { z } from "zod";
import {
  EMAIL_SETTINGS,
  NICKNAME_SETTINGS,
  IDENTIFIER_SETTINGS,
} from "./constants";
import { getSymbolsWordWithNumber } from "./lib";
import { passwordSchemaField } from "./schemaFields";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(
      IDENTIFIER_SETTINGS.MIN,
      `Минимум ${getSymbolsWordWithNumber(IDENTIFIER_SETTINGS.MIN)}`,
    )
    .max(
      IDENTIFIER_SETTINGS.MAX,
      `Максимум ${getSymbolsWordWithNumber(IDENTIFIER_SETTINGS.MAX)}`,
    )
    .refine((value) => {
      return (
        EMAIL_SETTINGS.REGEX.test(value) || NICKNAME_SETTINGS.REGEX.test(value)
      );
    }, "Введите корректный email или логин"),
  password: passwordSchemaField,
  rememberMe: z.boolean(),
});
