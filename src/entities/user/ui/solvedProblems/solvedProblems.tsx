import type { SolvedProblemsProps } from './solvedProblems.types';
import { Flex } from 'antd';
import { SolvedProblemsByDifficulty, SolvedProblemsChart } from '..';
import styles from './solvedProblems.module.scss';

export const SolvedProblems = ({ problems }: SolvedProblemsProps) => {
  return (
    <Flex gap="large" className={styles.container}>
      <SolvedProblemsChart problems={problems} />
      <Flex vertical gap="small">
        <SolvedProblemsByDifficulty
          difficulty={'Easy'}
          problemProgress={problems.easy}
        />
        <SolvedProblemsByDifficulty
          difficulty={'Medium'}
          problemProgress={problems.medium}
        />
        <SolvedProblemsByDifficulty
          difficulty={'Hard'}
          problemProgress={problems.hard}
        />
      </Flex>
    </Flex>
  );
};
