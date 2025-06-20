/**
 * Returns a full name by combining the first and last name.
 * If any of the parameters are missing, it returns the available name.
 *
 * @example
 * getFullName('Иван', 'Иванов')
 * // 'Иван Иванов'
 *
 * @example
 * getFullName('Иван')
 * // 'Иван'
 *
 * @example
 * getFullName(undefined, 'Иванов')
 * // 'Иванов'
 *
 * @param {string} [firstName] - The first name.
 * @param {string} [lastName] - The last name.
 * @returns {string} The full name as a single string.
 */
export const getFullName = (firstName?: string, lastName?: string): string =>
  `${firstName ?? ""} ${lastName ?? ""}`.trim();
