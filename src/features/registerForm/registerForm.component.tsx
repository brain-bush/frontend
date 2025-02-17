'use client';

import type { RegisterForm as TRegisterForm } from '@/entities/auth';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { actions, registerSchema } from '@/entities/auth';
import { Flex } from 'antd';
import { RegisterFormButtons, RegisterFormFields } from './ui';
import { useCallback } from 'react';
import { useAppDispatch } from '@/shared/model';
import { PolicyAgreement } from '@/shared/ui';
import styles from './registerForm.module.scss';
import { ROUTER_PATHS } from '@/shared/constants';
import { joinPaths } from '@/shared/lib';

export const RegisterForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const methods = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      nickname: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
    resolver: zodResolver(registerSchema),
  });

  const { handleSubmit } = methods;

  const handleRegister = useCallback(
    async (formData: TRegisterForm) => {
      const registerRequest = {
        ...formData,
      };
      const response = await dispatch(actions.register(registerRequest));
      if (response.meta.requestStatus === 'fulfilled') {
        const path = joinPaths(
          ROUTER_PATHS.REGISTER.INDEX,
          ROUTER_PATHS.REGISTER.CONFIRM_EMAIL
        );
        router.push(path);
      }
      // TODO: handle error
    },
    [dispatch, router]
  );

  return (
    <FormProvider {...methods}>
      <Flex
        component="form"
        onSubmit={handleSubmit(handleRegister)}
        vertical
        gap={40}
        className={styles.container}>
        <RegisterFormFields />
        <Flex vertical gap="large">
          <RegisterFormButtons />
          <PolicyAgreement context="register" />
        </Flex>
      </Flex>
    </FormProvider>
  );
};
