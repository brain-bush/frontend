import type { SolvedProblemsByDifficultyProps } from './solvedProblemsByDifficulty.types';
import { Flex } from 'antd';
import { cn } from '@/shared/lib';
import { upperFirst } from 'lodash';
import Text from 'antd/es/typography/Text';
import styles from './solvedProblemsByDifficulty.module.scss';

export const SolvedProblemsByDifficulty = ({
  difficulty,
  problemProgress,
}: SolvedProblemsByDifficultyProps) => {
  return (
    <Flex
      vertical
      align="center"
      className={cn(styles.container, styles[difficulty])}>
      <Text className={styles.difficulty}>{upperFirst(difficulty)}</Text>
      <Text>{`${problemProgress.solved}/${problemProgress.count}`}</Text>
    </Flex>
  );
};
