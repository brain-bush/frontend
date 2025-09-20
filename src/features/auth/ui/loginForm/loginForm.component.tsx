'use client';

import type { LoginForm as TLoginForm } from '@/entities/auth';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { actions, getIdentifierType, loginSchema } from '@/entities/auth';
import { Flex } from 'antd';
import { LoginFormButtons, LoginFormFields } from './ui';
import { useCallback } from 'react';
import { useAppDispatch } from '@/shared/model';
import { useNotification } from '@/shared/hooks';
import { PolicyAgreement } from '@/shared/ui';
import styles from './loginForm.module.scss';
import { extractErrorData } from '@/shared/lib';

export const LoginForm = () => {
  const dispatch = useAppDispatch();

  const notificationApi = useNotification();

  const methods = useForm({
    defaultValues: {
      identifier: '',
      password: '',
      rememberMe: false,
    },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
    resolver: zodResolver(loginSchema),
  });

  const { handleSubmit } = methods;

  const handleLogin = useCallback(
    async (formData: TLoginForm) => {
      const loginRequest = {
        ...formData,
        identifierType: getIdentifierType(formData.identifier),
      };

      try {
        await dispatch(actions.localLogin(loginRequest)).unwrap();
      } catch (error) {
        const errorData = extractErrorData(error);

        notificationApi.error({
          message: 'Неверные учетные данные',
          description:
            errorData?.message ||
            'Проверьте правильность учетных данных или повторите попытку позже',
        });
      }
    },
    [dispatch, notificationApi]
  );

  return (
    <FormProvider {...methods}>
      <Flex
        component="form"
        onSubmit={handleSubmit(handleLogin)}
        vertical
        gap={40}
        className={styles.container}>
        <LoginFormFields />
        <Flex vertical gap="large">
          <LoginFormButtons />
          <PolicyAgreement context="login" />
        </Flex>
      </Flex>
    </FormProvider>
  );
};
