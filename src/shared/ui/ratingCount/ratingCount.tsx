import { IconText } from '../';
import { CrownOutlined } from '@ant-design/icons';
import type { RatingCountProps } from './ratingCount.types';
import { separateNumber } from '../../lib';
import styles from './ratingCount.module.scss';
import clsx from 'clsx';

export const RatingCount = ({ value, className }: RatingCountProps) => {
  return (
    <IconText
      icon={<CrownOutlined />}
      text={separateNumber(value)}
      className={clsx(styles.container, className)}
      gap={4}
    />
  );
};
