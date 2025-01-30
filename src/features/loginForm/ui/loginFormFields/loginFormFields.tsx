'use client';

import { useFormContext } from 'react-hook-form';
import { LoginFormFieldsConfigProvider } from './loginFormFields.providers';
import { RHFInput, RHFInputPassword, Link as UiLink } from '@/shared/ui';
import { ROUTER_PATHS } from '@/shared/constants';
import type { LoginForm } from '@/entities/auth';
import { UserOutlined, KeyOutlined } from '@ant-design/icons';
import { Flex, Typography } from 'antd';
import Link from 'next/link';
import styles from './loginFormFields.module.scss';

const { Text } = Typography;

export const LoginFormFields = () => {
  const { formState } = useFormContext<LoginForm>();

  const { errors } = formState;

  return (
    <LoginFormFieldsConfigProvider>
      <Flex vertical gap="large" className={styles.container}>
        <Flex component="label" vertical gap="small">
          <Text className={styles.labelText}>Логин</Text>
          <RHFInput<LoginForm>
            name="login"
            required
            placeholder="Ввести"
            prefix={<UserOutlined />}
          />
          {errors.login && <Text type="danger">{errors.login.message}</Text>}
        </Flex>
        <Flex vertical gap="small">
          <Flex component="label" vertical gap="small">
            <Text className={styles.labelText}>Пароль</Text>
            <RHFInputPassword<LoginForm>
              name="password"
              required
              placeholder="Ввести"
              prefix={<KeyOutlined />}
            />
            {errors.password && (
              <Text type="danger">{errors.password.message}</Text>
            )}
          </Flex>
          <Link
            href={ROUTER_PATHS.HOME + ROUTER_PATHS.PASSWORD_RESTORE}
            legacyBehavior
            passHref>
            <UiLink className={styles.refreshLink}>Забыли пароль?</UiLink>
          </Link>
        </Flex>
      </Flex>
    </LoginFormFieldsConfigProvider>
  );
};
