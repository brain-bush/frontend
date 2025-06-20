"use client";

import type { TimerProps } from "./timer.types";
import { getTimerStr } from "../../lib";
import { useCurrentDate } from "../../hooks";
import Text from "antd/es/typography/Text";
import styles from "./timer.module.scss";

export const Timer = ({ start, end }: TimerProps) => {
  const now = useCurrentDate();

  const timerStr = getTimerStr(now, end, { start });

  return <Text className={styles.time}>{timerStr}</Text>;
};
