import type { ContestStatusProps, StatusLabels } from './contestStatus.types';
import { Flex } from 'antd';
import { Timer } from '@/shared/ui';
import { getIsTimerShown } from './lib';
import Text from 'antd/es/typography/Text';
import styles from './contestStatus.module.scss';

export const ContestStatus = ({ status, contestStart }: ContestStatusProps) => {
  const now = new Date();
  const isTimerShown = getIsTimerShown(status, contestStart);

  const statusLabels: StatusLabels = {
    archive: 'Завершен',
    counting: 'Подсчет результатов',
    ongoing: 'Идёт',
    upcoming: isTimerShown ? 'До начала' : 'Не начинался',
  };

  const label = statusLabels[status];

  return (
    <Flex className={styles.container} vertical align="center">
      <Text className={styles.status}>{label}</Text>
      {isTimerShown && <Timer start={now} end={contestStart} />}
    </Flex>
  );
};
