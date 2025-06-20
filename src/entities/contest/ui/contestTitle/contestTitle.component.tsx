import type { ContestTitleProps } from "./contestTitle.types";
import { cn } from "@/shared/lib";
import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";
import styles from "./contestTitle.module.scss";

export const ContestTitle = ({
  name,
  contestId,
  className,
  ...props
}: ContestTitleProps) => {
  return (
    <Title level={2} className={cn(styles.title, className)} {...props}>
      {name}&nbsp;
      <Text type="secondary" className={styles.contestId}>
        #{contestId}
      </Text>
    </Title>
  );
};
