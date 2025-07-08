'use client';

import { decodeBase64Safe } from '@/shared/lib';
import { useGetProblemSolutionsQuery } from '../api';
import { useProblemParams } from './useProblemParams';
import { cloneDeep } from 'lodash';

export const useLastSolution = () => {
  const { contestId, level } = useProblemParams();

  const { data: problemSolutions } = useGetProblemSolutionsQuery({
    contestId,
    level,
  });

  if (!problemSolutions) {
    return undefined;
  }

  const lastSolution = cloneDeep(problemSolutions?.at(-1)) || null;
  if (lastSolution) {
    lastSolution.code = decodeBase64Safe(lastSolution.code); // декодируем BASE64
  }

  return lastSolution;
};
