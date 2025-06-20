"use client";

import type { LanguageId, CheckProblemSolutionRequest } from "../types";
import { useAppDispatch } from "@/shared/model";
import { useCallback } from "react";
import { checkProblemSolutionMutation } from "../api";
import { useProblemParams } from "./useProblemParams";
import { useSendProblemSolutionNotification } from "./useSendProblemSolutionNotification";
import { useLastSolution } from "./useLastSolution";

export const useCheckProblemSolution = (
  code: string,
  languageId: LanguageId,
) => {
  const dispatch = useAppDispatch();

  const { contestId, problemLevel } = useProblemParams();

  const { contextHolder, openSuccessNotification, openErrorNotification } =
    useSendProblemSolutionNotification();

  const lastSolution = useLastSolution();

  const checkProblemSolution = useCallback(
    (onSuccess?: VoidFunction): void => {
      if (lastSolution) {
        const isNewSolutionEqualLast =
          lastSolution.code === code && lastSolution.languageId === languageId;

        if (isNewSolutionEqualLast) {
          openErrorNotification("Решение идентично предыдущему");
          return;
        }
      }

      const request: CheckProblemSolutionRequest = {
        contestId,
        problemLevel,
        code,
        languageId,
        date: new Date().toISOString(),
      };

      dispatch(checkProblemSolutionMutation(request));
      openSuccessNotification();
      onSuccess?.();
    },
    [
      dispatch,
      code,
      languageId,
      contestId,
      problemLevel,
      lastSolution,
      openSuccessNotification,
      openErrorNotification,
    ],
  );

  return { checkProblemSolution, notificationContextHolder: contextHolder };
};
