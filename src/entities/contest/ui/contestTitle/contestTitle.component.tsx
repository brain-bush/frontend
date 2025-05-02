import type { ContestTitleProps } from './contestTitle.types';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import styles from './contestTitle.module.scss';

export const ContestTitle = ({
  name,
  contestId,
  ...props
}: ContestTitleProps) => {
  return (
    <Title level={2} className={styles.title} {...props}>
      {name}&nbsp;
      <Text type="secondary" className={styles.contestId}>
        #{contestId}
      </Text>
    </Title>
  );
};
