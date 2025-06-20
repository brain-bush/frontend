"use client";

import { ContestInfo } from "./ui";
import { ProblemsList } from "@/features/problem";
import { useContest } from "@/entities/contest";
import { Flex, Divider } from "antd";
import { Timer } from "@/shared/ui";
import styles from "./contestPanel.module.scss";

export const ContestPanel = () => {
  const { data: contest } = useContest();

  if (!contest) {
    return null;
  }

  const { contestId, name, description, problems, start, end } = contest;

  return (
    <Flex vertical className={styles.container}>
      <Flex vertical gap="large" className={styles.main}>
        <ContestInfo info={{ contestId, name, description }} />
        <ProblemsList problems={problems} />
      </Flex>
      <Divider className={styles.divider} />
      <Flex
        vertical
        gap="small"
        align="end"
        justify="center"
        className={styles.footer}
      >
        <Timer start={new Date(start)} end={new Date(end)} />
      </Flex>
    </Flex>
  );
};
