import type { CheckboxProps } from "antd";
import type { Path } from "react-hook-form";

export type RHFCheckboxProps<T> = CheckboxProps & {
  name: Path<T>;
};
