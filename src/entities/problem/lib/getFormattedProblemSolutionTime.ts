import type { ISODate } from '@/shared/types';
import { getSecondsByDate, getDurationParts } from '@/shared/lib';

export const getFormattedProblemSolutionTime = (
  first: ISODate,
  second: ISODate
): string => {
  const firstSeconds = getSecondsByDate(new Date(first));
  const secondSeconds = getSecondsByDate(new Date(second));

  const differrence = Math.abs(firstSeconds - secondSeconds);
  const { hours, minutes } = getDurationParts(differrence);

  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');

  return `${formattedHours}:${formattedMinutes}`;
};
