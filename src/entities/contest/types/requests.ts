import type { Contest } from './contest';

export type ContestId = Contest['contestId'];

export type GetContestRequest = ContestId;

export type RegisterUserForContestRequest = ContestId;

export type GetContestMonitorRequest = ContestId;
