import type { CodeExampleProps } from './codeExample.types';
import { cn } from '@/shared/lib';
import styles from './codeExample.module.scss';
import { Flex } from 'antd';
import { CopyBtn } from '@/shared/ui/copyBtn';

export const CodeExample = ({
  title,
  children,
  className,
}: CodeExampleProps) => {
  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.title}>
        <Flex justify="space-between" align="center">
          {title}
          <CopyBtn text={children?.toString()} />
        </Flex>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
