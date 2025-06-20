"use client";

import type { LoginForm } from "@/entities/auth";
import { Button, Flex } from "antd";
import { Link as UiLink } from "@/shared/ui";
import { ROUTER_PATHS } from "@/shared/constants";
import { useFormContext } from "react-hook-form";
import Link from "next/link";
import styles from "./loginFormButtons.module.scss";

export const LoginFormButtons = () => {
  const { formState } = useFormContext<LoginForm>();

  const { isLoading, dirtyFields } = formState;

  const isSubmitDisabled = !(dirtyFields?.identifier && dirtyFields?.password);

  return (
    <Flex vertical gap="large" className={styles.container}>
      <Button
        htmlType="submit"
        disabled={isSubmitDisabled}
        block
        loading={isLoading}
        className={styles.btn}
      >
        Войти
      </Button>
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER.INDEX}
        legacyBehavior
        passHref
      >
        <UiLink className={styles.registerLink}>Регистрация</UiLink>
      </Link>
    </Flex>
  );
};
