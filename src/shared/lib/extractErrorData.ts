import type { DefaultErrorData } from '../types';

/**
 * Safely extracts the `data` property from an error object thrown by Redux Toolkit `unwrap()`.
 *
 * @param {unknown} error - The error object caught in a try/catch block.
 * @returns {DefaultErrorData} The extracted error data if available, otherwise undefined.
 *
 * @example
 * try {
 *   await dispatch(actions.confirmEmail(confirmEmailRequest)).unwrap();
 * } catch (error) {
 *   const data = extractErrorData(error);
 *   console.log(data?.message);
 * }
 */
export const extractErrorData = (error: unknown): DefaultErrorData => {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    return (error as { data?: DefaultErrorData }).data;
  }
  return undefined;
};
