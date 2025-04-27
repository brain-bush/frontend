import type {
  Contest,
  ContestForList,
  ContestMonitorProblemSummary,
  ContestMonitorUser,
} from '../types';

export type GetContestsListResponse = ContestForList[];

export type GetContestResponse = Contest;

export type GetContestMonitorResponse = {
  users: ContestMonitorUser[];
  problemsSummary: ContestMonitorProblemSummary[];
};
