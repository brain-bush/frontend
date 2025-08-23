import type { BackLinkProps } from './backLink.types';
import { IconText } from '../../ui';
import { ArrowLeftOutlined } from '@ant-design/icons';
import Link from 'next/link';
import styles from './backLink.module.scss';

export const BackLink = ({ label, ...props }: BackLinkProps) => {
  return (
    <Link {...props}>
      <IconText
        icon={<ArrowLeftOutlined />}
        text={label}
        className={styles.iconText}
      />
    </Link>
  );
};
