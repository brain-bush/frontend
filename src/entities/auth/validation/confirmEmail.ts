import { z } from 'zod';
import { OTP_SETTINGS } from './constants';
import { getDigitsWordWithNumber } from './lib';

export const confirmEmailSchema = z.object({
  code: z.string().regex(OTP_SETTINGS.REGEX, {
    message: `Код должен содержать ${getDigitsWordWithNumber(OTP_SETTINGS.MIN)} (0-9)`,
  }),
});
