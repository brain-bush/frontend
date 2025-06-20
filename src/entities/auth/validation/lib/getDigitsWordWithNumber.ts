import { getWordWithNumber } from '@/shared/lib';

export const getDigitsWordWithNumber = (num: number): string =>
  getWordWithNumber(num, {
    singular: 'цифра',
    few: 'цифры',
    plural: 'цифр',
  });
