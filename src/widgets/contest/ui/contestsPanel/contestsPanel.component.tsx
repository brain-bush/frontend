"use client";

import { useGetContestsListQuery } from "@/entities/contest";
import { ContestsList } from "@/features/contest";
import { Flex } from "antd";
import styles from "./contestsPanel.module.scss";

export const ContestsPanel = () => {
  const { data: contests } = useGetContestsListQuery();

  if (!contests) {
    return null;
  }

  return (
    <Flex vertical className={styles.container}>
      <ContestsList contests={contests} />
    </Flex>
  );
};
