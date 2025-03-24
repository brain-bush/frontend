import type { CodeExampleProps } from './codeExample.types';
import { cn } from '@/shared/lib';
import styles from './codeExample.module.scss';

export const CodeExample = ({
  title,
  children,
  className,
}: CodeExampleProps) => {
  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.title}>{title}</div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
