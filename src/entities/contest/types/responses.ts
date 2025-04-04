import type { ISODate, UppercaseLetter } from '@/shared/types';
import type { Contest } from './contest';
import type { ContestForList } from './contestForList';

export type GetContestsListResponse = ContestForList[];

export type GetContestResponse = Contest;

export type GetContestMonitorResponse = {
  nickname: string;
  avatar: string;
  problems: {
    level: UppercaseLetter;
    value: number;
    solutionDate: ISODate;
  }[];
  totalProblemStats: {
    level: UppercaseLetter;
    solvers: number;
    attempters: number;
  }[];
}[];
