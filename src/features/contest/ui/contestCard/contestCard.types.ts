import type { ContestForList } from '@/entities/contest';

export type ContestCardProps = {
  contest: ContestForList;
  cardType?: 'description' | 'image';
};
