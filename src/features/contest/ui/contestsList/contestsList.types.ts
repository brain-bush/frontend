import type { ContestForList } from '@/entities/contest';

export type ContestsListProps = {
  contests: ContestForList[];
  cardType: 'description' | 'image';
};
