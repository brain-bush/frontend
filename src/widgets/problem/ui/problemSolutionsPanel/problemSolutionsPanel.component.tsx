'use client';

import {
  useGetProblemSolutionsQuery,
  useProblemParams,
} from '@/entities/problem';
import { Flex } from 'antd/lib';
import { ProblemSolution } from '@/features/problem';
import styles from './problemSolutionsPanel.module.scss';

export const ProblemSolutionsPanel = () => {
  const { contestId, level } = useProblemParams();

  const { data: solutions } = useGetProblemSolutionsQuery({
    contestId,
    level,
  });

  if (!solutions) {
    return null;
  }

  const sortedSolutions = solutions.toSorted(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Flex vertical className={styles.container}>
      {sortedSolutions.map((solution) => (
        <ProblemSolution solution={solution} key={solution.date} />
      ))}
    </Flex>
  );
};
