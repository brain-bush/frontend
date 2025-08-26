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
import { useNotification } from '@/shared/hooks';
import { useUser } from '@/entities/auth';
import styles from './contestEnterBtn.module.scss';
import Text from 'antd/es/typography/Text';
import { extractErrorData } from '@/shared/lib';

export const ContestEnterBtn = ({
  status,
  isUserRegistered,
  contestId,
  contestName,
}: ContestEnterBtnProps) => {
  const router = useRouter();

  const isAuth = useAppSelector(selectors.getIsAuth);

  const dispatch = useAppDispatch();

  const notificationApi = useNotification();

  const user = useUser();

  const isDisabled =
    (isUserRegistered && status === 'upcoming') || status === 'counting';

  const handleClick = useCallback(async () => {
    if (isDisabled) {
      return;
    }

    if (!isAuth) {
      notificationApi.error({
        message: 'Ошибка',
        description: 'Необходимо авторизироваться',
      });
      return;
    }

    const userEmail = user?.socials.email || '***@**.**';

    if (!isUserRegistered && (status === 'ongoing' || status === 'upcoming')) {
      try {
        await dispatch(registerUserForContestMutation(contestId)).unwrap();
        notificationApi.success({
          message: contestName,
          description: (
            <Text>
              Вы зарегестрированы на соревновние {contestName}. Напоминание
              придет вам на почту {userEmail} за час до начала.
            </Text>
          ),
        });
      } catch (error) {
        const errorData = extractErrorData(error);

        notificationApi.error({
          message: 'Ошибка',
          description: errorData?.message || 'Упс! Что то пошло не так',
        });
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
    user,
    notificationApi,
  ]);

  const label = getContestEnterBtnLabel(status, isUserRegistered);

  return (
    <Button
      size="large"
      type={isUserRegistered && status === 'ongoing' ? 'primary' : 'default'}
      onClick={handleClick}
      className={styles.btn}
      disabled={isDisabled}>
      {label}
    </Button>
  );
};
