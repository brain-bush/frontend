import type { ConfirmEmailForm } from "@/entities/auth";
import { useFormContext } from "react-hook-form";
import { RHFInputOTP, RHFError } from "@/shared/ui";
import { Flex } from "antd";

export const ConfirmEmailFormFields = () => {
  const { formState } = useFormContext<ConfirmEmailForm>();

  const { errors } = formState;

  return (
    <Flex vertical gap="middle">
      <Flex component="label" vertical gap="small">
        <RHFInputOTP<ConfirmEmailForm> name="code" length={6} />
        <RHFError error={errors.code} />
      </Flex>
    </Flex>
  );
};
