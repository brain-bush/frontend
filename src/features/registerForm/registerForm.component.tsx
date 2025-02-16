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
    (formData: TRegisterForm) => {
      const registerRequest = {
        ...formData,
      };
      dispatch(actions.register(registerRequest));
      const path = `${ROUTER_PATHS.REGISTER}/${ROUTER_PATHS.CONFIRM_EMAIL}`;
      router.push(path);
    },
    [dispatch]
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
