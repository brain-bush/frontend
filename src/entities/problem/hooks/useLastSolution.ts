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

  return problemSolutions?.at(-1) || null;
};
