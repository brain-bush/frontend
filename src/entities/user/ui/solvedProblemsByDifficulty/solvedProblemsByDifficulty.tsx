import { Flex, Typography } from 'antd';
import type { SolvedProblemsByDifficultyProps } from './solvedProblemsByDifficulty.types';
import styles from './solvedProblemsByDifficulty.module.scss';

const { Text } = Typography;

export const SolvedProblemsByDifficulty = ({
  difficulty,
  problemProgress,
}: SolvedProblemsByDifficultyProps) => {
  return (
    <Flex vertical align="center" className={styles.container}>
      <Text className={styles.difficulty}>{difficulty}</Text>
      <Text>{`${problemProgress.solved}/${problemProgress.count}`}</Text>
    </Flex>
  );
};
