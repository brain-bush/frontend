import pluralize from "plural-ru";

type WordForms = {
  singular: string;
  few: string;
  plural: string;
};

/**
 * Returns a word with a number based on the rules of the Russian language.
 *
 * @example
 * getWordWithNumber(5, { singular: 'яблоко', few: 'яблока', plural: 'яблок' })
 * // '5 яблок'
 *
 * @param {number} num - Number
 * @param {WordForms} forms - Object with singular, few and plural forms
 * @returns {string} Word with a number
 */
export const getWordWithNumber = (
  num: number,
  { singular, few, plural }: WordForms,
): string => pluralize(num, `%d ${singular}`, `%d ${few}`, `%d ${plural}`);
