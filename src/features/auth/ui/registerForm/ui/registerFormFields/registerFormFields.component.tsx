import type { RegisterForm } from "@/entities/auth";
import { useFormContext } from "react-hook-form";
import { RHFInput, RHFInputPassword, RHFError } from "@/shared/ui";
import { Flex } from "antd";

export const RegisterFormFields = () => {
  const { formState } = useFormContext<RegisterForm>();

  const { errors } = formState;

  return (
    <Flex vertical gap="large">
      <Flex component="label" vertical gap="small">
        <RHFInput<RegisterForm> name="firstName" required placeholder="Имя" />
        <RHFError error={errors.firstName} />
        <RHFInput<RegisterForm>
          name="lastName"
          required
          placeholder="Фамилия"
        />
        <RHFError error={errors.lastName} />
      </Flex>
      <Flex component="label" vertical gap="small">
        <RHFInput<RegisterForm>
          name="nickname"
          required
          placeholder="Имя пользователя"
        />
        <RHFError error={errors.nickname} />
        <RHFInput<RegisterForm> name="email" required placeholder="E-mail" />
        <RHFError error={errors.email} />
      </Flex>
      <Flex component="label" vertical gap="small">
        <RHFInputPassword<RegisterForm>
          name="password"
          required
          placeholder="Пароль"
        />
        <RHFError error={errors.password} />
        <RHFInputPassword<RegisterForm>
          name="confirmPassword"
          required
          placeholder="Повторите пароль"
        />
        <RHFError error={errors.confirmPassword} />
      </Flex>
    </Flex>
  );
};
