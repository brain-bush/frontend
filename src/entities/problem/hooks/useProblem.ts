'use client';

import { useGetProblemQuery } from '../api';
import { useProblemParams } from './useProblemParams';

export const useProblem = () => {
  const { contestId, level } = useProblemParams();

  const problem = useGetProblemQuery({
    contestId,
    level,
  });

  return problem;
};
