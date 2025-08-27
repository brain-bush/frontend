'use client';

import { useGetUserProblemsQuery } from '@/features/profile';
import { Empty, Flex } from 'antd';
import { ProblemCard } from '@/entities/problem';
import Text from 'antd/es/typography/Text';
import styles from './profileProblemsList.module.scss';

export const ProfileProblemsList = () => {
  const { data: problems } = useGetUserProblemsQuery();

  if (!problems) return null;

  const filteredPorblems = problems.filter((problem) => problem.isSolved);

  if (filteredPorblems.length === 0) {
    return (
      <Flex align="center" justify="center" className={styles.emptyContainer}>
        <Empty
          description={
            <Text type="secondary">Решенные задачи отсутствуют</Text>
          }
        />
      </Flex>
    );
  }

  return (
    <Flex vertical component="ul" className={styles.container}>
      {filteredPorblems.map((problem) => (
        <li
          className={styles.item}
          key={`${problem.contestId}${problem.level}`}>
          <ProblemCard problem={problem} type="profile" />
        </li>
      ))}
    </Flex>
  );
};
