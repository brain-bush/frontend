'use client';

import { useGetUserProblemsQuery } from '@/features/profile';
import { Flex } from 'antd';
import { ProblemCard } from '@/entities/problem';
import styles from './profileProblemsList.module.scss';

export const ProfileProblemsList = () => {
  const { data: problems } = useGetUserProblemsQuery();

  if (!problems) return null;

  return (
    <Flex vertical component="ul" className={styles.container}>
      {problems.map((problem) => (
        <li
          className={styles.item}
          key={`${problem.contestId}${problem.level}`}>
          <ProblemCard problem={problem} type="profile" />
        </li>
      ))}
    </Flex>
  );
};
