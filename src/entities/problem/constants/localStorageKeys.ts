import type { UppercaseLetter } from '@/shared/types';

export const PROBLEM_LOCAL_STORAGE_KEYS = {
  EDITOR_SETTINGS: (contestId: string, level: UppercaseLetter) =>
    `editorSettings${contestId}.${level}`,
};
