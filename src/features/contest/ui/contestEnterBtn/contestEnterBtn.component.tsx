'use client';

import type { ContestEnterBtnProps } from './contestEnterBtn.types';
import { Button } from 'antd';
import { useRouter } from 'next/navigation';
import { ROUTER_PATHS } from '@/shared/constants';
import { useAppDispatch } from '@/shared/model';
import { registerUserForContestMutation } from '@/entities/contest';
import { useCallback } from 'react';
import { getContestEnterBtnLabel } from './lib';
import styles from './contestEnterBtn.module.scss';

export const ContestEnterBtn = ({
  status,
  isUserRegistered,
  contestId,
}: ContestEnterBtnProps) => {
  const router = useRouter();

  const dispatch = useAppDispatch();

  const isDisabled =
    (isUserRegistered && status === 'upcoming') ||
    (!isUserRegistered && status === 'ongoing') ||
    status === 'counting';

  const handleClick = useCallback(() => {
    if (isDisabled) {
      return;
    }

    if (status === 'upcoming' && !isUserRegistered) {
      dispatch(registerUserForContestMutation(contestId));
    }

    if (status === 'ongoing' && isUserRegistered) {
      router.push(
        ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.INDEX(contestId.toString())
      );
    }

    if (status === 'archive') {
      router.push(
        ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.MONITOR(contestId.toString())
      );
    }
  }, [dispatch, router, isUserRegistered, status, contestId]);

  const label = getContestEnterBtnLabel(status, isUserRegistered);

  return (
    <Button
      size="large"
      onClick={handleClick}
      className={styles.btn}
      disabled={isDisabled}>
      {label}
    </Button>
  );
};
