'use client';

import { useContest } from '@/entities/contest';
import { useLastSolution } from '@/entities/problem';
import { useCurrentDate } from '@/shared/hooks';
import { getTimerStr } from '@/shared/lib';
import {
  MS_BEETWEEN_SOLUTION_SENDING,
  MS_BEFORE_UNLIMITED_SOLUTION_SENDING,
} from '../constants';

type ProblemSolutionTimer = {
  timerStr: string;
  isReadyToSend: boolean;
};

export const useSendProblemSolutionTimer = (): ProblemSolutionTimer => {
  const now = useCurrentDate();

  const { data: contest } = useContest();

  const lastSolution = useLastSolution();

  if (!contest || lastSolution === undefined) {
    return { timerStr: '', isReadyToSend: false };
  }

  if (lastSolution === null) {
    return { timerStr: '', isReadyToSend: true };
  }

  const nowMs = now.getTime();
  const contestEndMs = new Date(contest.end).getTime();
  const lastSolutionMs = new Date(lastSolution.date).getTime();

  const readyToSendDate = new Date(
    lastSolutionMs + MS_BEETWEEN_SOLUTION_SENDING
  );

  const isSendingUnlimited =
    contestEndMs - nowMs < MS_BEFORE_UNLIMITED_SOLUTION_SENDING;

  const isReadyToSend = now > readyToSendDate || isSendingUnlimited;

  const timerStr = getTimerStr(now, readyToSendDate, {
    alwaysShowHours: false,
  });

  return { timerStr, isReadyToSend };
};
