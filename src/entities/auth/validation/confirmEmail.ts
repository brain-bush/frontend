import { z } from 'zod';
import { OTP_SETTINGS } from './constants';
import { getSymbolsWordWithNumber } from './lib';

export const confirmEmailSchema = z.object({
  code: z
    .string()
    .min(OTP_SETTINGS.MIN, {
      message: `Код должен состоять из ${getSymbolsWordWithNumber(OTP_SETTINGS.MIN)}`,
    })
    .max(OTP_SETTINGS.MAX, {
      message: `Код должен состоять из ${getSymbolsWordWithNumber(OTP_SETTINGS.MIN)}`,
    })
    .regex(OTP_SETTINGS.REGEX, {
      message: `Код должен состоять из ${getSymbolsWordWithNumber(OTP_SETTINGS.MIN)}`,
    }),
});
