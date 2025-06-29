import type { ContestsListProps } from './contestsList.types';
import { Flex } from 'antd';
import { ContestCard } from '../contestCard';
import styles from './contestsList.module.scss';

export const ContestsList = ({ contests }: ContestsListProps) => {
  const sortedContests = [...contests].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );

  return (
    <Flex component="ul" className={styles.list} vertical>
      {sortedContests.map((contest) => (
        <li key={`contestForList${contest.contestId}`}>
          <ContestCard contest={contest} />
        </li>
      ))}
    </Flex>
  );
};
