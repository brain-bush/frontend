'use client';

import { selectors, type LoginForm } from '@/entities/auth';
import { Button, Flex } from 'antd';
import { ROUTER_PATHS } from '@/shared/constants';
import { useFormContext } from 'react-hook-form';
import Link from 'next/link';
import styles from './loginFormButtons.module.scss';
import { useAppSelector } from '@/shared/model';

export const LoginFormButtons = () => {
  const isLoadingRedux = useAppSelector(selectors.getIsLoading);

  const { formState } = useFormContext<LoginForm>();
  const { isSubmitting, dirtyFields } = formState;

  const isLoading = isSubmitting || isLoadingRedux;
  const isSubmitDisabled =
    !(dirtyFields.identifier && dirtyFields.password) || isLoading;

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        type="primary"
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isLoading}
        className={styles.btn}>
        Войти
      </Button>
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER.INDEX}
        legacyBehavior
        passHref>
        <Button type="link">Регистрация</Button>
      </Link>
    </Flex>
  );
};
