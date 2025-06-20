import type { ProblemsListProps } from "./problemsList.types";
import { Divider, Flex } from "antd";
import { joinPaths } from "@/shared/lib";
import { ProblemCard } from "@/entities/problem";
import { getSolvedProblemsCount } from "./lib";
import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";
import styles from "./problemsList.module.scss";

export const ProblemsList = ({ problems }: ProblemsListProps) => {
  const problemsCount = getSolvedProblemsCount(problems);

  const problemsProgress = `${problemsCount.total} / ${problemsCount.solved}`;

  return (
    <Flex vertical gap="large" component="section">
      <Title level={3} className={styles.title}>
        Tasks&nbsp;&nbsp;&nbsp;
        <Text type="secondary" className={styles.problemsProgress}>
          {problemsProgress}
        </Text>
      </Title>
      <Flex vertical component="ul" className={styles.list}>
        {problems.map((problem) => (
          <li
            key={joinPaths(problem.contestId.toString(), problem.problemLevel)}
          >
            <Divider className={styles.divider} />
            <ProblemCard problem={problem} />
          </li>
        ))}
      </Flex>
    </Flex>
  );
};
