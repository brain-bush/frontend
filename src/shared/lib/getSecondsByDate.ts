/**
 * Get the number of seconds since the UNIX epoch for a given date.
 * @param date The Date object (e.g. new Date('2022-07-01T14:30:00.000Z'))
 * @returns The number of seconds since January 1, 1970 (e.g. 1656685800)
 */
export const getSecondsByDate = (date: Date): number => {
  return Math.floor(new Date(date).getTime() / 1000);
};
