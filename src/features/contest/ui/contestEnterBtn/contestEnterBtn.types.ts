import type { ContestStatus } from '@/entities/contest';
import type { ContestId } from '@/entities/contest';

export type ContestEnterBtnProps = {
  status: ContestStatus;
  isUserRegistered: boolean;
  contestId: ContestId;
  contestName: string;
};
