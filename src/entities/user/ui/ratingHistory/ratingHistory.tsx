import { Flex, Typography } from 'antd';
import { RatingHistoryChart } from '../ratingHistoryChart';
import styles from './ratingHistory.module.scss';

const { Title } = Typography;

export const RatingHistory = () => {
  return (
    <Flex vertical gap="middle" className={styles.container}>
      <Title level={5} className={styles.title}>
        Статистика изменения рейтинга
      </Title>
      <RatingHistoryChart />
    </Flex>
  );
};
