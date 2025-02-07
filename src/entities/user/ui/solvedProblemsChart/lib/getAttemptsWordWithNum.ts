import pluralize from 'plural-ru';

export const getAttemptsWordWithNum = (num: number): string =>
  pluralize(num, '%d Попытка', '%d Попытки', '%d Попыток');
