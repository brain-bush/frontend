'use client';

import type { LoginForm as TLoginForm } from '@/entities/auth';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { actions, getIdentifierType, loginSchema } from '@/entities/auth';
import { Flex } from 'antd';
import { LoginFormButtons, LoginFormFields } from './ui';
import { useCallback } from 'react';
import { useAppDispatch } from '@/shared/model';
import { PolicyAgreement } from '@/shared/ui';
import styles from './loginForm.module.scss';

export const LoginForm = () => {
  const dispatch = useAppDispatch();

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
    (formData: TLoginForm) => {
      const loginRequest = {
        ...formData,
        identifierType: getIdentifierType(formData.identifier),
      };
      console.log('loginRequest', loginRequest);
      dispatch(actions.localLogin(loginRequest));
    },
    [dispatch]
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
