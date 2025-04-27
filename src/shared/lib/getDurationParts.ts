/**
 * Decomposes a total number of seconds into hours, minutes, and seconds.
 *
 * @param seconds - The total number of seconds to split (e.g. 3661).
 * @returns An object with the following properties:
 *   - hours:   The whole hours portion.
 *   - minutes: The whole minutes remainder after hours are removed.
 *   - seconds: The seconds remainder after hours and minutes are removed.
 *
 * @example
 * getDurationParts(3661);
 * // -> { hours: 1, minutes: 1, seconds: 1 }
 */
export const getDurationParts = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return { hours, minutes, seconds: secs };
};
