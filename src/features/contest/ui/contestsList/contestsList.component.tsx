import type { ContestsListProps } from "./contestsList.types";
import { Flex } from "antd";
import { ContestCard } from "../contestCard";
import styles from "./contestsList.module.scss";

export const ContestsList = ({ contests }: ContestsListProps) => {
  return (
    <Flex component="ul" className={styles.list} vertical>
      {contests.map((contest) => (
        <li key={`contestForList${contest.contestId}`}>
          <ContestCard contest={contest} />
        </li>
      ))}
    </Flex>
  );
};
