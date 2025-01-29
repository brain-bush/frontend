import pluralize from 'plural-ru';

export const getSymbolsWord = (num: number): string =>
  pluralize(num, 'символа', 'символов', 'символов');
