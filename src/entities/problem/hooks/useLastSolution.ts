'use client';

import { useGetProblemSolutionsQuery } from '../api';
import { useProblemParams } from './useProblemParams';

export const useLastSolution = () => {
  const { contestId, level } = useProblemParams();

  const { data: problemSolutions } = useGetProblemSolutionsQuery({
    contestId,
    level,
  });

  if (!problemSolutions) {
    return undefined;
  }

  const lastSolution = problemSolutions?.at(-1) || null;
  if (lastSolution) {
    lastSolution.code = atob(lastSolution.code); // декодируем BASE64
  }

  return lastSolution;
};
