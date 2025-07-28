import type { CONTESTS_TABS } from '../constants';

export type ContestsTabKey =
  (typeof CONTESTS_TABS)[keyof typeof CONTESTS_TABS]['key'];
