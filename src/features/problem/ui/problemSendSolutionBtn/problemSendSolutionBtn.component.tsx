"use client";

import type { ProblemSendSolutionBtnProps } from "./problemSendSolutionBtn.types";
import { useCheckProblemSolution } from "@/entities/problem";
import { SecondaryButtonConfigProvider } from "@/shared/providers";
import { Button } from "antd";
import { useSendProblemSolutionTimer } from "../../hooks";
import styles from "./problemSendSolutionBtn.module.scss";
import { cn } from "@/shared/lib";

export const ProblemSendSolutionBtn = ({
  code,
  languageId,
  onSend,
  children = "Отправить решение",
  className,
  ...props
}: ProblemSendSolutionBtnProps) => {
  const { checkProblemSolution, notificationContextHolder } =
    useCheckProblemSolution(code, languageId);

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
    <>
      {notificationContextHolder}
      <SecondaryButtonConfigProvider key="submit">
        <Button
          size="large"
          disabled={isDisabled}
          onClick={handleCheckProblemSolution}
          className={cn(styles.btn, className)}
          {...props}
        >
          {isReadyToSend ? children : timerStr}
        </Button>
      </SecondaryButtonConfigProvider>
    </>
  );
};
