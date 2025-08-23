'use client';

import type { CopyBtnProps } from './copyBtn.types';
import { Button } from 'antd';
import { CopyOutlined } from '@ant-design/icons';
import { cn } from '../../lib';
import { useMessage } from '../../hooks';
import styles from './copyBtn.module.scss';

export const CopyBtn = ({ text, className, ...props }: CopyBtnProps) => {
  const messageApi = useMessage();

  const handleCopy = () => {
    if (text !== undefined) {
      navigator.clipboard.writeText(text);
      messageApi.open({
        type: 'success',
        content: 'Скопировано!',
        duration: 2,
      });
    }
  };

  return (
    <Button
      type="text"
      size="small"
      className={cn(styles.btn, className)}
      icon={<CopyOutlined />}
      onClick={handleCopy}
      {...props}
    />
  );
};
