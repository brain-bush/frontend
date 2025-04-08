'use client';

import type { ProblemSendSolutionFileBtnProps } from './problemSendSolutionFileBtn.types';
import { useModal } from '@/shared/hooks';
import { PaperClipOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { ProblemSendSolutionFileModal } from '../problemSendSolutionFileModal';

export const ProblemSendSolutionFileBtn = ({
  onSendSolution,
  ...props
}: ProblemSendSolutionFileBtnProps) => {
  const { isOpen, open, close } = useModal();

  return (
    <>
      <Button
        icon={<PaperClipOutlined />}
        size="large"
        onClick={open}
        {...props}
      />
      <ProblemSendSolutionFileModal
        open={isOpen}
        onCancel={close}
        onSendSolution={onSendSolution}
      />
    </>
  );
};
