import React from 'react';
import type { CodeExampleProps } from './codeExample.types';
import styles from './codeExample.module.scss';

export const CodeExample = ({ title, children }: CodeExampleProps) => {
  return (
    <div style={{ width: '100%' }}>
      <div className={styles.title}>{title}</div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
