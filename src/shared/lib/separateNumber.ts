/**
 * Formats a number by adding thousand separators according to Russian locale rules.
 *
 * @example
 * separateNumber(1000000)
 * // '1 000 000'
 *
 * @param {number} num - The number to format.
 * @returns {string} The formatted number as a string.
 */
export const separateNumber = (num: number): string => num.toLocaleString();
