import type { DefaultProps } from './codeExample.types';
import styles from './codeExample.module.scss';

export const CodeExample = ({ title, children }: DefaultProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.title}>{title}</div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
