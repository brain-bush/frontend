'use client';

import type { LanguageId, CheckProblemSolutionRequest } from '../types';
import { useAppDispatch } from '@/shared/model';
import { useCallback } from 'react';
import { checkProblemSolutionMutation } from '../api';
import { useProblemParams } from './useProblemParams';

export const useCheckProblemSolution = (
  code: string,
  languageId: LanguageId
) => {
  const dispatch = useAppDispatch();

  const { contestId, problemLevel } = useProblemParams();

  const checkProblemSolution = useCallback((): void => {
    const request: CheckProblemSolutionRequest = {
      contestId,
      problemLevel,
      code,
      languageId,
      date: new Date().toISOString(),
    };
    console.log(request);

    dispatch(checkProblemSolutionMutation(request));
  }, [dispatch, code, languageId, contestId, problemLevel]);

  return { checkProblemSolution };
};
