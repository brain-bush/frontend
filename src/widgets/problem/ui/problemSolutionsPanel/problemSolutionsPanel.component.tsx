'use client';

import {
  useGetProblemSolutionsQuery,
  useProblemParams,
} from '@/entities/problem';
import { Flex } from 'antd/lib';
import { ProblemSolution } from '@/features/problemSolution';
import styles from './problemSolutionsPanel.module.scss';

export const ProblemSolutionsPanel = () => {
  const { contestId, problemLevel } = useProblemParams();

  const { data: problemSolutions } = useGetProblemSolutionsQuery({
    contestId,
    problemLevel,
  });

  if (!problemSolutions) {
    return null;
  }

  return (
    <Flex vertical className={styles.container}>
      {problemSolutions.map((solution) => (
        <ProblemSolution solution={solution} key={solution.date} />
      ))}
    </Flex>
  );
};
