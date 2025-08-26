'use client';

import { selectors, type RegisterForm } from '@/entities/auth';
import { Button, Flex } from 'antd';
import { ROUTER_PATHS } from '@/shared/constants';
import { useFormContext } from 'react-hook-form';
import { useAppSelector } from '@/shared/model';
import Link from 'next/link';
import styles from './registerFormButtons.module.scss';

export const RegisterFormButtons = () => {
  const isLoadingRedux = useAppSelector(selectors.getIsLoading);

  const { formState } = useFormContext<RegisterForm>();

  const { isSubmitting, dirtyFields } = formState;

  const isLoading = isSubmitting || isLoadingRedux;

  const isSubmitDisabled =
    isLoading ||
    !(
      dirtyFields.firstName &&
      dirtyFields.lastName &&
      dirtyFields.nickname &&
      dirtyFields.email &&
      dirtyFields.password &&
      dirtyFields.confirmPassword
    );

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        type="primary"
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isLoading}
        className={styles.btn}>
        Зарегистрироваться
      </Button>
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN}
        legacyBehavior
        passHref>
        <Button type="link">Войти</Button>
      </Link>
    </Flex>
  );
};
