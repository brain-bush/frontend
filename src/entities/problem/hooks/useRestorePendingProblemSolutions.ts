'use client';

import type { GetProblemSolutionsResponse } from '../types';
import { useAppDispatch } from '@/shared/model';
import { checkProblemSolutionMutation } from '../api';
import { useEffect } from 'react';

export const useRestorePendingProblemSolutions = (
  solutions: GetProblemSolutionsResponse,
  isRequestFulfilled: boolean
) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isRequestFulfilled) {
      return;
    }

    const pendingSolutions = solutions.filter(
      (solution) => solution.checkResult === 'checking'
    );

    pendingSolutions.forEach((solution) => {
      const { code, contestId, date, languageId, level } = solution;

      dispatch(
        checkProblemSolutionMutation({
          code,
          contestId,
          date,
          languageId,
          level,
          isRefreshed: true,
        })
      );
    });
  }, [isRequestFulfilled]);
};
