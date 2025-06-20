"use client";

import { Input } from "antd";
import { Controller, useFormContext } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import type { RHFInputPasswordProps } from "./RHFInputPassword.types";

export const RHFInputPassword = <T extends FieldValues>({
  name,
  ...props
}: RHFInputPasswordProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => <Input.Password {...field} {...props} />}
    />
  );
};
