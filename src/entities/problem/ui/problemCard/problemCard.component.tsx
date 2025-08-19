import type { ProblemCardProps } from './problemCard.types';
import { Flex } from 'antd';
import { ProblemSolutionStatusSticker } from '../problemSolutionStatusSticker';
import { getProblemDiffculty } from '../../lib';
import { ROUTER_PATHS } from '@/shared/constants';
import Text from 'antd/es/typography/Text';
import styles from './problemCard.module.scss';
import Link from 'next/link';

export const ProblemCard = ({ problem }: ProblemCardProps) => {
  const { contestId, level, name, difficulty, userStats } = problem;
  const { bestCheckResult } = userStats;

  const problemIdText = `${contestId}.${level}`;

  return (
    <Link
      href={
        ROUTER_PATHS.HOME +
        ROUTER_PATHS.CONTEST.PROBLEM(contestId.toString(), level)
      }>
      <Flex
        align="center"
        justify="space-between"
        gap="large"
        className={styles.container}>
        <Flex gap="large" align="center">
          <Text className={styles.problemId}>{problemIdText}</Text>
          <Text className={styles.name}>{name}</Text>
        </Flex>
        <Flex gap="large" align="center">
          {bestCheckResult && (
            <ProblemSolutionStatusSticker checkResult={bestCheckResult} />
          )}
          <Text className={styles.difficulty}>
            {getProblemDiffculty(difficulty)}
          </Text>
        </Flex>
      </Flex>
    </Link>
  );
};
