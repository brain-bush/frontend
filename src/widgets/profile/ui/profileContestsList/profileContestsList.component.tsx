'use client';

import { ContestsList } from '@/features/contest';
import { useGetUserContestsQuery } from '@/features/profile';

export const ProfileContestsList = () => {
  const { data: contests } = useGetUserContestsQuery();

  if (!contests) return null;

  return <ContestsList contests={contests} cardType="image" />;
};
