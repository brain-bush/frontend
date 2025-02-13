import type { LoginForm } from '@/entities/auth';
import { useFormContext } from 'react-hook-form';
import {
  RHFInput,
  RHFInputPassword,
  RHFCheckbox,
  Link as UiLink,
} from '@/shared/ui';
import { ROUTER_PATHS } from '@/shared/constants';
import { Flex, ConfigProvider } from 'antd';
import Link from 'next/link';
import Text from 'antd/es/typography/Text';
import styles from './loginFormFields.module.scss';

export const LoginFormFields = () => {
  const { formState } = useFormContext<LoginForm>();

  const { errors } = formState;

  return (
    <Flex vertical gap="middle">
      <Flex component="label" vertical gap="small">
        <Text>E-mail / Никнейм</Text>
        <RHFInput<LoginForm> name="identifier" required placeholder="Ввести" />
        {errors.identifier && (
          <Text type="danger" className={styles.smText}>
            {errors.identifier.message}
          </Text>
        )}
      </Flex>
      <Flex vertical gap="small">
        <Flex component="label" vertical gap="small">
          <Text>Пароль</Text>
          <RHFInputPassword<LoginForm>
            name="password"
            required
            placeholder="Ввести"
          />
          {errors.password && (
            <Text type="danger" className={styles.smText}>
              {errors.password.message}
            </Text>
          )}
        </Flex>
        <Flex justify="space-between">
          <ConfigProvider theme={{ token: { fontSize: 14 } }}>
            <RHFCheckbox<LoginForm> name="rememberMe">
              <Text className={styles.smText}>Запомнить меня</Text>
            </RHFCheckbox>
          </ConfigProvider>
          <Link
            href={ROUTER_PATHS.HOME + ROUTER_PATHS.PASSWORD_RESTORE}
            legacyBehavior
            passHref>
            <UiLink className={styles.smText}>Забыли пароль?</UiLink>
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
};
