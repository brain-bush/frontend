'use client';

import type { CodeExampleProps } from './codeExample.types';
import { cn } from '@/shared/lib';
import styles from './codeExample.module.scss';
import { useRef } from 'react';
import { Button, Flex } from 'antd';
import { CopyOutlined } from '@ant-design/icons';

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
      ;
      <div className={styles.title}>
        <Flex justify="space-between" align="center">
          {title}
          <Button
            type="text"
            icon={<CopyOutlined />}
            onClick={handleCopy}></Button>
        </Flex>
      </div>
      <div ref={contentRef} className={styles.content}>
        {children}
      </div>
    </div>
  );
};
