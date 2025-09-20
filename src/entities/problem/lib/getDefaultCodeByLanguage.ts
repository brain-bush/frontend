import type { Problem, LanguageId } from '../types';

export const getDefaultCodeByLanguage = (
  languages: Problem['languages'],
  languageId: LanguageId
) =>
  (
    languages.find(
      (item) => item.id === languageId
    ) as Problem['languages'][number]
  ).defaultCode;
