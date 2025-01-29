'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/entities/auth';
import { Flex } from 'antd';
import { LoginFormButtons, LoginFormFields } from './ui';
import { useCallback } from 'react';

export const LoginForm = () => {
  const methods = useForm({
    defaultValues: {
      login: '',
      password: '',
    },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
    resolver: zodResolver(loginSchema),
  });

  const { handleSubmit, formState } = methods;

  const { dirtyFields } = formState;

  const isSubmitDisabled = !(dirtyFields?.login && dirtyFields?.password);

  const handleLogin = useCallback(() => {}, []);

  return (
    <FormProvider {...methods}>
      <Flex component="form" onSubmit={handleSubmit(handleLogin)} vertical>
        <LoginFormFields />
        <LoginFormButtons isSubmitDisabled={isSubmitDisabled} />
      </Flex>
    </FormProvider>
  );
};
