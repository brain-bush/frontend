'use client';

import { CopyOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import type { CopyBtnProps } from './copyBtn.types';

export const CopyBtn = ({ text }: CopyBtnProps) => {
  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
    }
  };

  return (
    <Button type="text" icon={<CopyOutlined />} onClick={handleCopy}></Button>
  );
};
