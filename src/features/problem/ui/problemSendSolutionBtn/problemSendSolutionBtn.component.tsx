'use client';

import type { ProblemSendSolutionBtnProps } from './problemSendSolutionBtn.types';
import { useCheckProblemSolution } from '@/entities/problem';
import { Button } from 'antd';
import { useSendProblemSolutionTimer } from '../../hooks';
import { cn } from '@/shared/lib';
import styles from './problemSendSolutionBtn.module.scss';

export const ProblemSendSolutionBtn = ({
  code,
  languageId,
  onSend,
  children = 'Отправить решение',
  className,
  ...props
}: ProblemSendSolutionBtnProps) => {
  const { checkProblemSolution } = useCheckProblemSolution(code, languageId);

  const { isReadyToSend, timerStr } = useSendProblemSolutionTimer();

  const isDisabled = !code || !isReadyToSend;

  const handleCheckProblemSolution = () => {
    if (isDisabled) {
      return;
    }

    checkProblemSolution(() => {
      onSend?.();
    });
  };

  return (
    <Button
      size="large"
      disabled={isDisabled}
      type="primary"
      onClick={handleCheckProblemSolution}
      className={cn(styles.btn, className)}
      {...props}>
      {isReadyToSend ? children : timerStr}
    </Button>
  );
};
