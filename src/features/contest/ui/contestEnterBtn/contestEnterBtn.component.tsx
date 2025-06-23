'use client';

import type { ContestEnterBtnProps } from './contestEnterBtn.types';
import { Button } from 'antd';
import { useRouter } from 'next/navigation';
import { ROUTER_PATHS } from '@/shared/constants';
import { useAppDispatch, useAppSelector } from '@/shared/model';
import { registerUserForContestMutation } from '@/entities/contest';
import { useCallback } from 'react';
import { getContestEnterBtnLabel } from './lib';
import { selectors } from '@/entities/auth';
import styles from './contestEnterBtn.module.scss';
import { useNotifyMessage } from '@/shared/hooks';
import { useUser } from '@/entities/auth';

export const ContestEnterBtn = ({
  status,
  isUserRegistered,
  contestId,
  contestName,
}: ContestEnterBtnProps) => {
  const router = useRouter();

  const isAuth = useAppSelector(selectors.getIsAuth);

  const dispatch = useAppDispatch();

  const { openSuccessNotification, openErrorNotification, contextHolder } =
    useNotifyMessage();

  const user = useUser();

  const isDisabled =
    (isUserRegistered && status === 'upcoming') ||
    (!isUserRegistered && status === 'ongoing') ||
    status === 'counting';

  const handleClick = useCallback(async () => {
    if (isDisabled) {
      return;
    }

    if (!isAuth) {
      openErrorNotification('Необходимо авторизироваться');
    }

    const userEmail = user?.socials.email || '***@**.**';

    if (status === 'upcoming' && !isUserRegistered) {
      try {
        await dispatch(registerUserForContestMutation(contestId)).unwrap();
        openSuccessNotification(
          contestName,
          <>
            Вы зарегестрированы на соревновние {contestName}. Напоминание придет
            вам на почту {userEmail} за час до начала.{' '}
          </>,
          'Хорошо'
        );
      } catch (e) {
        console.error(e);
        openErrorNotification('Упс! Что то пошло не так');
      }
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
  }, [
    dispatch,
    router,
    isUserRegistered,
    status,
    contestId,
    contestName,
    isAuth,
    isDisabled,
    openErrorNotification,
    openSuccessNotification,
    user,
  ]);

  const label = getContestEnterBtnLabel(status, isUserRegistered);

  return (
    <>
      {contextHolder}
      <Button
        size="large"
        onClick={handleClick}
        className={styles.btn}
        disabled={isDisabled}>
        {label}
      </Button>
    </>
  );
};
