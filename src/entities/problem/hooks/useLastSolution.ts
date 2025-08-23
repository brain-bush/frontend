'use client';

import { useGetProblemSolutionsQuery } from '../api';
import { useProblemParams } from './useProblemParams';

export const useLastSolution = () => {
  const { contestId, level } = useProblemParams();

  const { data: problemSolutions } = useGetProblemSolutionsQuery({
    contestId,
    level,
  });

  console.log('useLastSolution problemSolutions', problemSolutions);

  if (!problemSolutions) {
    return undefined;
  }

  const sortedSolutions = problemSolutions.toSorted(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const lastSolution = sortedSolutions.at(0) || null;

  return lastSolution;
};
