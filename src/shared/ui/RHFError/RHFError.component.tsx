import type { RHFErrorProps } from "./RHFError.types";
import { cn } from "../../lib";
import Text from "antd/es/typography/Text";
import styles from "./RHFError.module.scss";

export const RHFError = ({ error, className, ...props }: RHFErrorProps) => {
  if (!error) return null;

  return (
    <Text type="danger" className={cn(styles.text, className)} {...props}>
      {error.message}
    </Text>
  );
};
