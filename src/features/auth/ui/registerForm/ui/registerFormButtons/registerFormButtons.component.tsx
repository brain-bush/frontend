"use client";

import type { RegisterForm } from "@/entities/auth";
import { Button, Flex } from "antd";
import { Link as UiLink } from "@/shared/ui";
import { ROUTER_PATHS } from "@/shared/constants";
import { useFormContext } from "react-hook-form";
import Link from "next/link";
import styles from "./registerFormButtons.module.scss";

export const RegisterFormButtons = () => {
  const { formState } = useFormContext<RegisterForm>();

  const { isLoading, dirtyFields } = formState;

  const isSubmitDisabled = !(
    dirtyFields?.firstName &&
    dirtyFields?.lastName &&
    dirtyFields?.nickname &&
    dirtyFields?.email &&
    dirtyFields?.password &&
    dirtyFields?.confirmPassword
  );

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isLoading}
        className={styles.btn}
      >
        Зарегистрироваться
      </Button>
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN}
        legacyBehavior
        passHref
      >
        <UiLink className={styles.registerLink}>Войти</UiLink>
      </Link>
    </Flex>
  );
};
