import type { ISODate } from '@/shared/types';
import type { ContestStatus } from '../types';

export type ContestForList = {
  contestId: number;
  start: ISODate;
  end: ISODate;
  status: ContestStatus;
  name: string;
  description: string;
  isUserRegistered: boolean;
};
