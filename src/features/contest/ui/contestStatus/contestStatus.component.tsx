'use client';

import type { ContestStatusProps } from './contestStatus.types';
import { Flex } from 'antd';
import { Timer } from '@/shared/ui';
import { getContestStatusTimerOptions } from './lib';
import { contestApi, CONTEST_TAGS } from '@/entities/contest';
import { useAppDispatch } from '@/shared/model';
import { useCallback } from 'react';
import Text from 'antd/es/typography/Text';
import styles from './contestStatus.module.scss';

export const ContestStatus = ({
  status,
  contestStart,
  contestEnd,
}: ContestStatusProps) => {
  const dispatch = useAppDispatch();

  const { isShown, label, timerStart, timerEnd } = getContestStatusTimerOptions(
    status,
    contestStart,
    contestEnd
  );

  const onTimerEnd = useCallback(() => {
    dispatch(
      contestApi.util.invalidateTags([{ type: CONTEST_TAGS.CONTESTS_LIST }])
    );
  }, [dispatch]);

  return (
    <Flex className={styles.container} vertical align="center">
      <Text className={styles.status}>{label}</Text>
      {isShown && (
        <Timer
          start={timerStart}
          end={timerEnd}
          className={styles.timer}
          onEnd={onTimerEnd}
        />
      )}
    </Flex>
  );
};
