import type { LoginForm } from '@/entities/auth';
import { useFormContext } from 'react-hook-form';
import { RHFInput, RHFInputPassword, RHFCheckbox, RHFError } from '@/shared/ui';
import { ROUTER_PATHS } from '@/shared/constants';
import { Flex, ConfigProvider } from 'antd';
import { default as UiLink } from 'antd/es/typography/Link';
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
        <RHFError error={errors.identifier} />
      </Flex>
      <Flex vertical gap="small">
        <Flex component="label" vertical gap="small">
          <Text>Пароль</Text>
          <RHFInputPassword<LoginForm>
            name="password"
            required
            placeholder="Ввести"
          />
          <RHFError error={errors.password} />
        </Flex>
        <Flex justify="space-between">
          <ConfigProvider
            theme={{
              token: { fontSize: 14, colorBgContainer: 'transparent' },
            }}>
            <RHFCheckbox<LoginForm>
              name="rememberMe"
              style={{ alignItems: 'center' }}>
              <Text className={styles.smText}>Запомнить меня</Text>
            </RHFCheckbox>
          </ConfigProvider>
          <div>
            <Link
              href={ROUTER_PATHS.HOME + ROUTER_PATHS.PASSWORD_RESTORE}
              legacyBehavior
              passHref>
              <UiLink className={styles.smText}>Забыли пароль?</UiLink>
            </Link>
          </div>
        </Flex>
      </Flex>
    </Flex>
  );
};
