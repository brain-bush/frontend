'use client';

import type { TimerProps } from './timer.types';
import { cn, getTimerStr } from '../../lib';
import { useCurrentDate } from '../../hooks';
import { useEffect, useState } from 'react';
import Text from 'antd/es/typography/Text';
import styles from './timer.module.scss';

export const Timer = ({
  start,
  end,
  onEnd,
  className,
  ...props
}: TimerProps) => {
  const now = useCurrentDate();
  const [isEnd, setIsEnd] = useState<boolean>(false);

  useEffect(() => {
    if (!isEnd && now >= end) {
      setIsEnd(true);
      onEnd?.();
    }
  }, [now]);

  const timerStr = getTimerStr(now, end, { start });

  return (
    <Text className={cn(styles.time, className)} {...props}>
      {timerStr}
    </Text>
  );
};
