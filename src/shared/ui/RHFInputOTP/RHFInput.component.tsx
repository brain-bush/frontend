'use client';

import { Input } from 'antd';
import { Controller, useFormContext } from 'react-hook-form';
import type { FieldValues } from 'react-hook-form';
import type { RHFInputOTPProps } from './RHFInput.types';

export const RHFInputOTP = <T extends FieldValues>({
  length,
  name,
  ...props
}: RHFInputOTPProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Input.OTP length={length} {...field} {...props} />
      )}
    />
  );
};
