import type { SolvedProblemsCountProps } from './solvedProblemsCount.types';
import { Flex } from 'antd';
import {
  SolvedProblemsByDifficulty,
  SolvedProblemsChart,
} from '@/entities/user';
import styles from './solvedProblems.module.scss';

export const SolvedProblemsCount = ({ problems }: SolvedProblemsCountProps) => {
  return (
    <Flex gap="large" className={styles.container}>
      <SolvedProblemsChart problems={problems} />
      <Flex vertical gap="small">
        <SolvedProblemsByDifficulty
          difficulty="easy"
          problemProgress={problems.easy}
        />
        <SolvedProblemsByDifficulty
          difficulty="medium"
          problemProgress={problems.medium}
        />
        <SolvedProblemsByDifficulty
          difficulty="hard"
          problemProgress={problems.hard}
        />
      </Flex>
    </Flex>
  );
};
