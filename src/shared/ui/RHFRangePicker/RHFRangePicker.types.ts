import type { RangePickerProps } from 'antd/lib/date-picker';
import type { Path } from 'react-hook-form';

export type RHFRangePickerProps<T> = RangePickerProps & {
  name: Path<T>;
};
