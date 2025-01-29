'use client';

import { LoginFormButtonsConfigProvider } from './loginFormButtons.providers';
import { Button, Flex, Divider } from 'antd';
import { YA_OAUTH_URL } from '@/entities/auth';
import type { LoginForm } from '@/entities/auth';
import { Link as UiLink } from '@/shared/ui';
import { ROUTER_PATHS } from '@/shared/constants';
import type { LoginFormButtonsProps } from './loginFormButtons.types';
import { useFormContext } from 'react-hook-form';
import Link from 'next/link';
import styles from './loginFormButtons.module.scss';

export const LoginFormButtons = ({
  isSubmitDisabled,
}: LoginFormButtonsProps) => {
  const { formState } = useFormContext<LoginForm>();

  const { isLoading } = formState;

  return (
    <LoginFormButtonsConfigProvider>
      <Flex vertical gap="large" className={styles.container}>
        <Flex vertical gap="small" align="center">
          <Button
            htmlType="submit"
            disabled={isSubmitDisabled}
            block
            loading={isLoading}>
            Войти в аккаунт
          </Button>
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
            <Button loading={isLoading} block>
              Войти при помощи Яндекс
            </Button>
          </Link>
        </Flex>
      </Flex>
    </LoginFormButtonsConfigProvider>
  );
};
