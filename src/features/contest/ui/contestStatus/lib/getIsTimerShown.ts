import type { ContestStatus } from '@/entities/contest';
import { getSecondsByDate } from '@/shared/lib';
import { SECONDS_BEFORE_COUNTDOWN } from '../constants';

export const getIsTimerShown = (status: ContestStatus, constestStart: Date) => {
  const now = new Date();
  const secondsLeft = getSecondsByDate(constestStart) - getSecondsByDate(now);

  const isUpcoming = status === 'upcoming' && secondsLeft >= 0;

  return isUpcoming && secondsLeft < SECONDS_BEFORE_COUNTDOWN;
};
