'use client';

import { type ConfirmEmailForm } from '@/entities/auth';
import { Button, Flex } from 'antd';
import { useFormContext } from 'react-hook-form';
import styles from './confirmEmailFormButtons.module.scss';
import { OPTTimer } from './ui';

export const ConfirmEmailFormButtons = () => {
  const { formState } = useFormContext<ConfirmEmailForm>();
  const { isLoading, dirtyFields } = formState;
  const isSubmitDisabled = !dirtyFields?.code;

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isLoading}
        className={styles.btn}>
        Подтвердить
      </Button>
      <OPTTimer />
    </Flex>
  );
};
