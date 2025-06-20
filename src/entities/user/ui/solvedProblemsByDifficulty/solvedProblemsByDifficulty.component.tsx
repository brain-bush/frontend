import type { SolvedProblemsByDifficultyProps } from "./solvedProblemsByDifficulty.types";
import { Flex } from "antd";
import Text from "antd/es/typography/Text";
import styles from "./solvedProblemsByDifficulty.module.scss";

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
