import type { LoaderProps } from './loader.types';
import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from 'antd';
import styles from './loader.module.scss';

export const Loader = (props: LoaderProps) => {
  return (
    <Spin
      indicator={<LoadingOutlined spin className={styles.loaderIcon} />}
      size="small"
      {...props}
    />
  );
};
