'use client';

import { useUser } from '@/entities/auth';
import { ROUTER_PATHS } from '@/shared/constants';
import { UserOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import Link from 'next/link';
import styles from './profileLink.module.scss';

export const ProfileLink = ({ ...props }) => {
  const user = useUser();

  if (!user) {
    return null;
  }

  const { nickname } = user;

  return (
    <Link {...props} href={ROUTER_PATHS.HOME + ROUTER_PATHS.PROFILE(nickname)}>
      <Flex className={styles.iconWrapper}>
        <UserOutlined />
      </Flex>
    </Link>
  );
};
