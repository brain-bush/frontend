'use client';

import type { ConfirmEmailRequest } from '@/entities/auth';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  actions,
  confirmEmailSchema,
  useEmailToConfirm,
} from '@/entities/auth';
import { Flex } from 'antd';
import { ConfirmEmailFormButtons, ConfirmEmailFormFields } from './ui';
import { useCallback } from 'react';
import { useAppDispatch } from '@/shared/model';
import { useNotification } from '@/shared/hooks';
import { extractErrorData } from '@/shared/lib';

export const ConfirmEmailForm = () => {
  const dispatch = useAppDispatch();
  const emailToConfirm = useEmailToConfirm();

  const notificationApi = useNotification();

  const methods = useForm({
    defaultValues: {
      email: '',
      code: '',
    },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
    resolver: zodResolver(confirmEmailSchema),
  });

  const { handleSubmit } = methods;

  const handleConfirm = useCallback(
    async (formData: ConfirmEmailRequest) => {
      if (!emailToConfirm) {
        return;
      }
      const confirmEmailRequest = {
        ...formData,
        email: emailToConfirm,
      };

      try {
        await dispatch(actions.confirmEmail(confirmEmailRequest)).unwrap();
      } catch (error) {
        const errorData = extractErrorData(error);

        notificationApi.error({
          message: 'Ошибка',
          description:
            errorData?.message ||
            'Проверьте правильность учетных данных или повторите попытку позже',
        });
      }
    },
    [dispatch, emailToConfirm, notificationApi]
  );

  return (
    <FormProvider {...methods}>
      <Flex
        component="form"
        onSubmit={handleSubmit(handleConfirm)}
        vertical
        gap={40}>
        <ConfirmEmailFormFields />
        <ConfirmEmailFormButtons />
      </Flex>
    </FormProvider>
  );
};
