import type { ContestStatus } from '@/entities/contest';

export type ContestStatusProps = {
  status: ContestStatus;
  contestStart: Date;
};

export type StatusLabels = Record<ContestStatus, string>;
