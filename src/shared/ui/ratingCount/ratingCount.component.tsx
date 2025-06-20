import type { RatingCountProps } from './ratingCount.types';
import { CrownOutlined } from '@ant-design/icons';
import { IconText } from '../iconText/iconText.component';
import { separateNumber, cn } from '../../lib';
import styles from './ratingCount.module.scss';

export const RatingCount = ({ value, className }: RatingCountProps) => {
  return (
    <IconText
      icon={<CrownOutlined />}
      text={separateNumber(value)}
      className={cn(styles.container, className)}
      gap={4}
    />
  );
};
