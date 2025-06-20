import type { PasswordProps } from "antd/lib/input";
import type { Path } from "react-hook-form";

export type RHFInputPasswordProps<T> = PasswordProps & {
  name: Path<T>;
};
