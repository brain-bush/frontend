import type { FieldError } from "react-hook-form";
import type { TextProps } from "antd/es/typography/Text";

export type RHFErrorProps = TextProps & {
  error: FieldError | undefined;
};
