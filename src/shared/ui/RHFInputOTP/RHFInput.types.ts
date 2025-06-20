import type { OTPProps } from "antd/es/input/OTP";
import type { Path } from "react-hook-form";

export type RHFInputOTPProps<T> = OTPProps & {
  name: Path<T>;
};
