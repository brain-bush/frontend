'use client';

import type { ProblemParams } from '../types';
import { useParams } from 'next/navigation';

export const useProblemParams = () => {
  const { contestId, level } = useParams<ProblemParams>();

  return { contestId: parseInt(contestId), level };
};
