'use client';

import type { ColumnConfig } from '@ant-design/plots';
import type { RatingHistoryChartProps } from './ratingHistoryChart.types';
import { Column } from '@ant-design/plots';
import { RATING_LABEL } from './ratingHistoryChart.constants';
import { getMappedConfigData } from './ratingHistoryChart.lib';

export const RatingHistoryChart = ({ data }: RatingHistoryChartProps) => {
  const mappedConfigData = getMappedConfigData(data);

  const config: ColumnConfig = {
    data: mappedConfigData,
    xField: 'date',
    yField: RATING_LABEL,
    style: {
      fill: '#847e7e',
    },
    legend: false,
    marginLeft: 0,
    marginRight: 0,
    marginBottom: 0,
    height: 140,
    autoFit: false,
  };

  return <Column {...config} />;
};
