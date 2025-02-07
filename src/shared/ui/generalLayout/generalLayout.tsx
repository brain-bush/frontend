'use client';

import { Layout } from 'antd';
import type { GeneralLayoutProps } from './generalLayout.types';
import clsx from 'clsx';
import styles from './generalLayout.module.scss';

const { Content, Sider } = Layout;

export const GeneralLayout = ({
  sider,
  siderType = 'left',
  children,
}: GeneralLayoutProps) => {
  const hasSider = Boolean(sider);

  return (
    <Layout
      hasSider={hasSider}
      className={clsx(styles.container, styles[siderType])}>
      {hasSider && (
        <Sider
          theme={'light'}
          className={styles.sider}
          collapsed
          collapsedWidth={296}>
          {sider}
        </Sider>
      )}
      <Content>{children}</Content>
    </Layout>
  );
};
