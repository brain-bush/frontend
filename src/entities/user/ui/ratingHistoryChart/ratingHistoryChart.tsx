'use client';

import { Column } from '@ant-design/plots';
import type { ColumnConfig } from '@ant-design/plots';

export const RatingHistoryChart = () => {
  const data = [
    { date: 'дек 2024', Рейтинг: 4212 },
    { date: 'янв', Рейтинг: 5553 },
    { date: 'фев', Рейтинг: 2312 },
    { date: 'мар', Рейтинг: 5535 },
    { date: 'апр', Рейтинг: 5135 },
    { date: 'июн', Рейтинг: 4345 },
    { date: 'июл', Рейтинг: 5255 },
    { date: 'авг', Рейтинг: 5955 },
  ];

  const config: ColumnConfig = {
    data: data,
    xField: 'date',
    yField: 'Рейтинг',
    style: {
      fill: '#847e7e',
    },
    legend: false,
    marginLeft: 0,
    marginRight: 0,
    marginLBottom: 0,
    height: 140,
  };

  return <Column {...config} />;
};
