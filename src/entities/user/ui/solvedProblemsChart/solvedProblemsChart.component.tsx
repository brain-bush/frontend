'use client';

import type { SolvedProblemsChartProps } from './solvedProblemsChart.types';
import type { PieConfig } from '@ant-design/plots';
import { Pie } from '@ant-design/plots';
import { Flex } from 'antd';
import {
  SOLVED_LABEL,
  SOLVED_PROBLEMS_CHART_SIZE,
} from './solvedProblemsChart.constants';
import { getWordWithNumber } from '@/shared/lib';
import Text from 'antd/es/typography/Text';
import styles from './solvedProblemsChart.module.scss';

export const SolvedProblemsChart = ({ problems }: SolvedProblemsChartProps) => {
  const configData = [
    { difficulty: 'Easy', [SOLVED_LABEL]: problems.easy.solved },
    { difficulty: 'Medium', [SOLVED_LABEL]: problems.medium.solved },
    { difficulty: 'Hard', [SOLVED_LABEL]: problems.hard.solved },
  ];

  const config: PieConfig = {
    data: configData,

    angleField: SOLVED_LABEL,
    colorField: 'difficulty',
    innerRadius: 0.9,
    scale: {
      color: {
        range: ['#4096ff', '#f0c963', '#dc4057'],
      },
    },
    legend: null,
    margin: 0,
    width: SOLVED_PROBLEMS_CHART_SIZE.LG,
    height: SOLVED_PROBLEMS_CHART_SIZE.LG,
  };

  const attemptsWordWithNum = getWordWithNumber(problems.attempts, {
    singular: 'Попытка',
    few: 'Попытки',
    plural: 'Попыток',
  });

  return (
    <div className={styles.container}>
      <Pie {...config} />
      <Flex vertical gap="middle" className={styles.labelsContainer}>
        <Flex vertical align="center">
          <div>
            <Text className={styles.solvedProblemsPart}>
              {problems.totalSolved}
            </Text>
            <Text>/{problems.total}</Text>
          </div>
          <Text>Решено задач</Text>
        </Flex>
        <Text type="secondary">{attemptsWordWithNum}</Text>
      </Flex>
    </div>
  );
};
