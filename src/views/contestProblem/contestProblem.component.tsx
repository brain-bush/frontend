import { Flex } from "antd";
import { GeneralLayout } from "@/shared/ui";
import { ContestHeaderPanel } from "@/features/contest";
import { Problem } from "@/widgets/problem";
import styles from "./contestProblem.module.scss";

export const ContestProblem = () => {
  return (
    <GeneralLayout width="xxl">
      <Flex vertical gap="middle">
        <ContestHeaderPanel />
        <Problem className={styles.problem} />
      </Flex>
    </GeneralLayout>
  );
};
