'use client';

import type { SolvedProblemsChartProps } from './solvedProblemsChart.types';
import { Pie } from '@ant-design/plots';
import type { PieConfig } from '@ant-design/plots';
import { Flex, Typography } from 'antd';
import { SOLVED_PROBLEMS_CHART_SIZE } from './constants';
import { getAttemptsWordWithNum } from './lib';
import styles from './solvedProblemsChart.module.scss';

const { Text } = Typography;

export const SolvedProblemsChart = ({ problems }: SolvedProblemsChartProps) => {
  const config: PieConfig = {
    data: [
      { difficulty: 'Easy', Решено: problems.easy.solved },
      { difficulty: 'Medium', Решено: problems.medium.solved },
      { difficulty: 'Hard', Решено: problems.hard.solved },
    ],
    angleField: 'Решено',
    colorField: 'difficulty',
    innerRadius: 0.9,
    scale: {
      color: {
        palette: 'greys',
      },
    },
    legend: null,
    margin: 0,
    width: SOLVED_PROBLEMS_CHART_SIZE.LG,
    height: SOLVED_PROBLEMS_CHART_SIZE.LG,
  };

  const attemptsWordWithNum = getAttemptsWordWithNum(problems.attempts);

  return (
    <div className={styles.container}>
      <Pie {...config} />
      <Flex vertical gap="large" className={styles.labelsContainer}>
        <Flex vertical align="center">
          <div>
            <Text className={styles.solvedProblemsPart}>
              {problems.totalSolved}
            </Text>
            <Text>/{problems.total}</Text>
          </div>
          Решено задач
        </Flex>
        <Text type="secondary">{attemptsWordWithNum}</Text>
      </Flex>
    </div>
  );
};
