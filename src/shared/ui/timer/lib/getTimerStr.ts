import { getDurationParts, getSecondsByDate } from '../../../lib';

export const getTimerStr = (now: Date, start: Date, end: Date): string => {
  const startSeconds = getSecondsByDate(start);
  const endSeconds = getSecondsByDate(end);
  const nowSeconds = getSecondsByDate(now);

  const timerDuration = endSeconds - startSeconds;

  const secondsLeft =
    startSeconds > nowSeconds
      ? timerDuration
      : Math.max(endSeconds - nowSeconds, 0);

  const { hours, minutes, seconds } = getDurationParts(secondsLeft);

  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');

  return `${formattedHours} : ${formattedMinutes} : ${formattedSeconds}`;
};
