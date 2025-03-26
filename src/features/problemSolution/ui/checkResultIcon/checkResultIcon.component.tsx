import type { CheckResultIconProps } from './checkResultIcon.types';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import styles from './checkResultIcon.module.scss';

export const CheckResultIcon = ({ checkResult }: CheckResultIconProps) => {
  if (checkResult === 'OK') {
    return <CheckCircleOutlined className={styles.success} />;
  }
  if (checkResult === 'checking') {
    return <ClockCircleOutlined className={styles.loading} />;
  }
  return <CloseCircleOutlined className={styles.error} />;
};
