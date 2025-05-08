'use client';

import { useUser } from '@/entities/auth';
import { ROUTER_PATHS } from '@/shared/constants';
import { LoginOutlined, UserOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import Link from 'next/link';
import styles from './profileLink.module.scss';

export const ProfileLink = ({ ...props }) => {
  const user = useUser();

  const isAuth = user !== null;

  const href = isAuth
    ? ROUTER_PATHS.HOME + ROUTER_PATHS.PROFILE(user.nickname)
    : ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN;

  return (
    <Link href={href} {...props}>
      <Flex className={styles.iconWrapper}>
        {isAuth ? <UserOutlined /> : <LoginOutlined />}
      </Flex>
    </Link>
  );
};
