import { ContestsList } from '@/features/contest';
import { Flex } from 'antd';
import styles from './contestsAvailableList.module.scss';
import { useGetContestsListQuery } from '@/entities/contest';
import type { ContestsAvailableListProps } from './contestsAvailableList.types';

export const ContestsAvailableList = ({ type }: ContestsAvailableListProps) => {
  const { data: contests } = useGetContestsListQuery();
  if (!contests) {
    return null;
  }

  const availableList = contests.filter(
    (value) => value.status === 'ongoing' || value.status === 'upcoming'
  );
  const endedList = contests.filter(
    (value) => value.status === 'counting' || value.status === 'archive'
  );
  const historyList = contests.filter((value) => value.isUserRegistered);

  const typeOfList = (type: string) => {
    switch (type) {
      case 'available':
        return availableList;
      case 'ended':
        return endedList;
      case 'history':
        return historyList;
    }
  };

  const filteredContests = typeOfList(type);

  if (!filteredContests) {
    return null;
  }

  return (
    <Flex vertical className={styles.container}>
      <ContestsList contests={filteredContests} />
    </Flex>
  );
};
