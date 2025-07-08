import type { ContestStatus } from '@/entities/contest';
import { getSecondsByDate } from '@/shared/lib';
import { SECONDS_BEFORE_COUNTDOWN } from '../constants';
import type { StatusLabels } from '../contestStatus.types';

export const getContestStatusTimerOptions = (
  status: ContestStatus,
  contestStart: Date,
  contestEnd: Date
) => {
  const now = new Date();
  const nowSeconds = getSecondsByDate(now);
  const contestStartSeconds = getSecondsByDate(contestStart);
  const contestEndSeconds = getSecondsByDate(contestEnd);

  const contestDurationSeconds = contestEndSeconds - contestStartSeconds;

  const secondsToStart = contestStartSeconds - nowSeconds;
  const secondsToEnd = contestEndSeconds - nowSeconds;

  const isUpcoming = status === 'upcoming' && secondsToStart >= 0;
  const isOngoing = status === 'ongoing' && secondsToEnd >= 0;

  const isTimerShown =
    (isUpcoming && secondsToStart < SECONDS_BEFORE_COUNTDOWN) ||
    (isOngoing && secondsToEnd < contestDurationSeconds);

  const statusLabels: StatusLabels = {
    archive: 'Завершен',
    counting: 'Подсчет результатов',
    ongoing: 'Идёт',
    upcoming: isTimerShown ? 'До начала' : 'Не начинался',
  };

  const label = statusLabels[status];

  const timerEnd = status === 'ongoing' ? contestEnd : contestStart;

  return { isShown: isTimerShown, timerStart: now, timerEnd, label };
};
