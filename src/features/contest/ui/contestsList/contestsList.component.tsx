import type { ContestsListProps } from './contestsList.types';
import { Empty, Flex } from 'antd';
import { ContestCard } from '../contestCard';
import Text from 'antd/es/typography/Text';
import styles from './contestsList.module.scss';

export const ContestsList = ({ contests, cardType }: ContestsListProps) => {
  if (contests.length === 0) {
    return (
      <Flex align="center" justify="center" className={styles.emptyContainer}>
        <Empty
          description={<Text type="secondary">Соревнования отсутствуют</Text>}
        />
      </Flex>
    );
  }

  return (
    <Flex component="ul" className={styles.list} vertical>
      {contests.map((contest) => (
        <li key={`contestForList${contest.contestId}`}>
          <ContestCard contest={contest} cardType={cardType} />
        </li>
      ))}
    </Flex>
  );
};
