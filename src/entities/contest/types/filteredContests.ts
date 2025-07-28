import type { ContestForList } from './contestForList';
import type { ContestsTabKey } from './contestsTabKey';

export type FilteredContests = Record<ContestsTabKey, ContestForList[]>;
