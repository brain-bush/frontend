'use client';

import type { ContestParams } from '../types';
import { useParams } from 'next/navigation';

export const useContestParams = () => {
  const { contestId } = useParams<ContestParams>();

  return { contestId: parseInt(contestId) };
};
