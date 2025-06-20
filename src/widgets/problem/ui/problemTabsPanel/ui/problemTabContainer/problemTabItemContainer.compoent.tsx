import type { DefaultProps } from "@/shared/types";
import { cn } from "@/shared/lib";
import styles from "./problemTabItemContainer.module.scss";

export const ProblemTabItemContainer = ({
  children,
  className,
}: DefaultProps) => {
  return <div className={cn(styles.tabContainer, className)}>{children}</div>;
};
