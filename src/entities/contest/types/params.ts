import type { ParamsWrapper } from '@/shared/types';

export type ContestParams = {
  contestId: string;
};

export type ContestParamsWrapper = ParamsWrapper<ContestParams>;
