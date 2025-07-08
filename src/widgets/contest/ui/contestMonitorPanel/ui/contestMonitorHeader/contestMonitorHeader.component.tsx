'use client';

import { Flex } from 'antd';
import { ROUTER_PATHS } from '@/shared/constants';
import { ContestTitle, useContest, useContestParams } from '@/entities/contest';
import { ArrowLeftOutlined } from '@ant-design/icons';
import Link from 'next/link';
import styles from './contestMonitorHeader.module.scss';

export const ContestMonitorHeader = () => {
  const { contestId } = useContestParams();
  const { data: contest } = useContest();

  if (!contest) {
    return null;
  }

  const { name, status } = contest;

  const href =
    status === 'ongoing'
      ? ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.INDEX(contestId.toString())
      : ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS;

  return (
    <Link href={href}>
      <Flex gap="small" align="center" className={styles.container}>
        <ArrowLeftOutlined />
        <Flex justify="center" className={styles.titleContainer}>
          <ContestTitle
            contestId={contestId}
            name={name}
            level={4}
            className={styles.title}
          />
        </Flex>
      </Flex>
    </Link>
  );
};
