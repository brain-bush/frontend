'use client';

import type { FieldValues } from 'react-hook-form';
import type { RHFRangePickerProps } from './RHFRangePicker.types';
import { DatePicker } from 'antd';
import { Controller, useFormContext } from 'react-hook-form';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

export const RHFRangePicker = <T extends FieldValues>({
  name,
  ...props
}: RHFRangePickerProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const { value, onChange } = field;
        const rangeValue: [dayjs.Dayjs | null, dayjs.Dayjs | null] = [
          value?.start ? dayjs(value.start) : null,
          value?.end ? dayjs(value.end) : null,
        ];

        return (
          <RangePicker
            {...field}
            value={rangeValue}
            onChange={(dates) =>
              onChange({
                start: dates?.[0]?.toISOString() ?? null,
                end: dates?.[1]?.toISOString() ?? null,
              })
            }
            {...props}
          />
        );
      }}
    />
  );
};
