import type { CodeExampleProps } from "./codeExample.types";
import { cn } from "@/shared/lib";
import { Flex } from "antd";
import { CopyBtn } from "@/shared/ui/copyBtn";
import styles from "./codeExample.module.scss";

export const CodeExample = ({ title, code, className }: CodeExampleProps) => {
  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.title}>
        <Flex justify="space-between" align="center">
          {title}
          <CopyBtn text={code} />
        </Flex>
      </div>
      <div className={styles.content}>{code}</div>
    </div>
  );
};
