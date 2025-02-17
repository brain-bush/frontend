import type { GetProps, Input } from 'antd';
import type { Path } from 'react-hook-form';

type OTPProps = GetProps<typeof Input.OTP>;
export type RHFInputOTPProps<T> = OTPProps & {
  length: number;
  name: Path<T>;
};
