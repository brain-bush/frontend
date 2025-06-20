import type { Tab } from "@/shared/types";

export const PROBLEM_TABS: Record<string, Tab> = {
  DESCRIPTION: {
    key: "description",
    label: "Описание",
  },
  SOLUTIONS: {
    key: "solutions",
    label: "Отправленные решения",
  },
} as const;
