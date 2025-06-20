import type { Activity } from '../../types';

export type ActivityStatsProps = {
  stats: Pick<Activity, 'maxSeries' | 'totalSent' | 'totalActiveDays'>;
};
