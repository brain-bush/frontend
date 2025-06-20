"use client";

import type { FieldValues } from "react-hook-form";
import type { RHFCheckboxProps } from "./RHFCheckbox.types";
import { Checkbox } from "antd";
import { Controller, useFormContext } from "react-hook-form";

export const RHFCheckbox = <T extends FieldValues>({
  name,
  children,
  ...props
}: RHFCheckboxProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange, onBlur, ref } }) => (
        <Checkbox
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          onBlur={onBlur}
          ref={ref}
          {...props}
        >
          {children}
        </Checkbox>
      )}
    />
  );
};
