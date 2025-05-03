'use client';

import type { ContestParams } from '../types';
import { useGetContestQuery } from '../api';
import { useParams } from 'next/navigation';

export const useContest = () => {
  const { contestId } = useParams<ContestParams>();

  const contest = useGetContestQuery(parseInt(contestId));

  return contest;
};
