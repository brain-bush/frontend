'use client';

import type { CodeExampleProps } from './codeExample.types';
import { cn } from '@/shared/lib';
import styles from './codeExample.module.scss';
import { useRef } from 'react';
import { Flex } from 'antd';
import { CopyBtn } from '@/shared/ui/copyBtn';

export const CodeExample = ({
  title,
  children,
  className,
}: CodeExampleProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const handleCopy = () => {
    const text = contentRef.current?.innerText;
    if (text) {
      navigator.clipboard.writeText(text);
    }
  };
  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.title}>
        <Flex justify="space-between" align="center">
          {title}
          <CopyBtn handler={handleCopy} />
        </Flex>
      </div>
      <div ref={contentRef} className={styles.content}>
        {children}
      </div>
    </div>
  );
};
