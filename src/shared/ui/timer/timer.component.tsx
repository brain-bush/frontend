'use client';

import type { TimerProps } from './timer.types';
import { useEffect, useState } from 'react';
import { getTimerStr } from './lib';
import Text from 'antd/es/typography/Text';
import styles from './timer.module.scss';

export const Timer = ({ start, end }: TimerProps) => {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const timerStr = getTimerStr(now, start, end);

  return <Text className={styles.time}>{timerStr}</Text>;
};
