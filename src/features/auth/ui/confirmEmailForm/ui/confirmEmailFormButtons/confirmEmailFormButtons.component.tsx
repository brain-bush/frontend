'use client';

import type { ConfirmEmailForm } from '@/entities/auth';
import { Button, Flex } from 'antd';
import { useFormContext } from 'react-hook-form';
import { OTPTimer } from '..';
import styles from './confirmEmailFormButtons.module.scss';

export const ConfirmEmailFormButtons = () => {
  const { formState } = useFormContext<ConfirmEmailForm>();

  const { isLoading, dirtyFields } = formState;

  const isSubmitDisabled = !dirtyFields?.code;

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        type="primary"
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isLoading}
        className={styles.btn}>
        Подтвердить
      </Button>
      <OTPTimer />
    </Flex>
  );
};
