import type { ISODate } from '@/shared/types';
import type { RatingHistory } from '../../types';
import type { RATING_LABEL } from './ratingHistoryChart.constants';

export type RatingHistoryChartProps = {
  data: RatingHistory[];
};

export type RatingHistoryChartConfigData = {
  date: ISODate;
  [RATING_LABEL]: number;
};
