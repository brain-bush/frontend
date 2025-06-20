import type { LanguageId } from "@/entities/problem";
import type { ButtonProps } from "antd";

export type ProblemSendSolutionBtnProps = ButtonProps & {
  code: string;
  languageId: LanguageId;
  onSend?: VoidFunction;
};
