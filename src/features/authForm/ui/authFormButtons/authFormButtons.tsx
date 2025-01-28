'use client';

import { AuthFormButtonsConfigProvider } from './authFormButtons.providers';
import { Button, Flex, Divider } from 'antd';
import { YA_OAUTH_URL } from '@/entities/auth';
import { Link as UiLink } from '@/shared/ui';
import { ROUTER_PATHS } from '@/shared/constants';
import Link from 'next/link';
import styles from './authFormButtons.module.scss';

export const AuthFormButtons = () => {
  return (
    <AuthFormButtonsConfigProvider>
      <Flex vertical gap="large" className={styles.container}>
        <Flex vertical gap="small" align="center">
          <Button block>Войти в аккаунт</Button>
          <Link
            href={ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER}
            legacyBehavior
            passHref>
            <UiLink className={styles.registerLink}>Регистрация</UiLink>
          </Link>
        </Flex>
        <div className={styles.dividerWrapper}>
          <Divider />
        </div>
        <Flex vertical gap="small">
          <Link href={YA_OAUTH_URL} legacyBehavior passHref>
            <Button block>Войти при помощи Яндекс</Button>
          </Link>
          <Button block>Войти в аккаунт</Button>
        </Flex>
      </Flex>
    </AuthFormButtonsConfigProvider>
  );
};
