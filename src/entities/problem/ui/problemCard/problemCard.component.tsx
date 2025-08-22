import type { ProblemCardProps } from './problemCard.types';
import { Flex } from 'antd';
import { ProblemSolutionStatusSticker } from '../problemSolutionStatusSticker';
import { getProblemDiffculty } from '../../lib';
import { ROUTER_PATHS } from '@/shared/constants';
import { cn, getFormattedDateTime } from '@/shared/lib';
import Text from 'antd/es/typography/Text';
import styles from './problemCard.module.scss';
import Link from 'next/link';

export const ProblemCard = ({ problem, type }: ProblemCardProps) => {
  const { contestId, level, name, difficulty, userStats } = problem;

  const problemIdText = `${contestId}.${level}`;

  const Card = () => (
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
        {userStats?.bestCheckResult && type === 'contest' && (
          <ProblemSolutionStatusSticker
            checkResult={userStats.bestCheckResult}
          />
        )}
        {type === 'profile' && (
          <>
            <Text
              className={cn(
                styles.difficulty,
                styles[`difficulty${difficulty}`]
              )}>
              {getProblemDiffculty(difficulty)}
            </Text>
            {userStats?.solvedAt && (
              <Text type="secondary" className={styles.date}>
                {getFormattedDateTime(new Date(userStats.solvedAt))}
              </Text>
            )}
          </>
        )}
      </Flex>
    </Flex>
  );

  if (type === 'profile') {
    return <Card />;
  }

  return (
    <Link
      href={
        ROUTER_PATHS.HOME +
        ROUTER_PATHS.CONTEST.PROBLEM(contestId.toString(), level)
      }>
      <Card />
    </Link>
  );
};
