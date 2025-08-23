import type { UppercaseLetter } from '@/shared/types';

export const PROBLEM_LOCAL_STORAGE_KEYS = {
  EDITOR_CODE: (contestId: string, level: UppercaseLetter) =>
    `editorCode${contestId}.${level}`,
};
