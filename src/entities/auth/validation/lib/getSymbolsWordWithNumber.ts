import { getWordWithNumber } from '@/shared/lib';

export const getSymbolsWordWithNumber = (num: number): string =>
  getWordWithNumber(num, {
    singular: 'символа',
    few: 'символов',
    plural: 'символов',
  });
