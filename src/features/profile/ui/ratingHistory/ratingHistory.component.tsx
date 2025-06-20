import type { RatingHistoryProps } from './ratingHistory.types';
import { Flex } from 'antd';
import { RatingHistoryChart } from '@/entities/user';
import { cn } from '@/shared/lib';
import Title from 'antd/es/typography/Title';
import styles from './ratingHistory.module.scss';

export const RatingHistory = ({
  ratingHistory,
  className,
}: RatingHistoryProps) => {
  return (
    <Flex vertical gap="middle" className={cn(styles.container, className)}>
      <Title level={5} className={styles.title}>
        Статистика изменения рейтинга
      </Title>
      <RatingHistoryChart data={ratingHistory} />
    </Flex>
  );
};
