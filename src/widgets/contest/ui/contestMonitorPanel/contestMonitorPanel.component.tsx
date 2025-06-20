import { Flex } from 'antd';
import { ContestMonitorTable } from '@/features/contest';
import { ContestMonitorHeader } from './ui';
import styles from './contestMonitorPanel.module.scss';

export const ContestMonitorPanel = () => {
  return (
    <Flex vertical className={styles.container}>
      <ContestMonitorHeader />
      <ContestMonitorTable />
    </Flex>
  );
};
