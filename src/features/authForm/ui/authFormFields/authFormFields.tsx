'use client';

import { AuthFormFieldsConfigProvider } from './authFormFields.providers';
import { UserOutlined, KeyOutlined } from '@ant-design/icons';
import { Flex, Typography } from 'antd';
import { RHFInput, RHFInputPassword, Link as UiLink } from '@/shared/ui';
import Link from 'next/link';
import styles from './authFormFields.module.scss';
import { ROUTER_PATHS } from '@/shared/constants';

const { Paragraph } = Typography;

export const AuthFormFields = () => {
  return (
    <AuthFormFieldsConfigProvider>
      <Flex vertical gap="large" className={styles.container}>
        <label>
          <Paragraph className={styles.labelText}>Логин</Paragraph>
          <RHFInput
            name="login"
            prefix={<UserOutlined />}
            placeholder="Ввести"
          />
        </label>
        <Flex vertical gap="small">
          <label>
            <Paragraph className={styles.labelText}>Пароль</Paragraph>
            <RHFInputPassword
              name="password"
              prefix={<KeyOutlined />}
              placeholder="Ввести"
            />
          </label>
          <Link
            href={ROUTER_PATHS.HOME + ROUTER_PATHS.REFRESH}
            legacyBehavior
            passHref>
            <UiLink className={styles.refreshLink}>Забыли пароль?</UiLink>
          </Link>
        </Flex>
      </Flex>
    </AuthFormFieldsConfigProvider>
  );
};
