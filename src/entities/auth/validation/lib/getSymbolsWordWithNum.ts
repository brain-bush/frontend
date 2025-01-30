import pluralize from 'plural-ru';

export const getSymbolsWordWithNum = (num: number): string =>
  pluralize(num, '%d символа', '%d символов', '%d символов');
