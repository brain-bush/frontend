'use client';

import { selectors, type ConfirmEmailForm } from '@/entities/auth';
import { Button, Flex } from 'antd';
import { useFormContext } from 'react-hook-form';
import { OTPTimer } from '..';
import { useAppSelector } from '@/shared/model';
import styles from './confirmEmailFormButtons.module.scss';

export const ConfirmEmailFormButtons = () => {
  const isLoadingRedux = useAppSelector(selectors.getIsLoading);

  const { formState } = useFormContext<ConfirmEmailForm>();
  const { isSubmitting, dirtyFields } = formState;

  const isLoading = isSubmitting || isLoadingRedux;
  const isSubmitDisabled = isLoading || !dirtyFields.code;

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        type="primary"
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isSubmitting}
        className={styles.btn}>
        Подтвердить
      </Button>
      <OTPTimer />
    </Flex>
  );
};
