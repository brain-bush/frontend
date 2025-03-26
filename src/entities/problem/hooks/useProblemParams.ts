'use client';

import type { ProblemParams } from '../types';
import { useParams } from 'next/navigation';

export const useProblemParams = () => {
  useParams<ProblemParams>();
  const { contestId, problemLevel } = useParams<ProblemParams>();

  return { contestId: parseInt(contestId), problemLevel };
};
