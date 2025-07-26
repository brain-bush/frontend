'use client';

import { PROBLEM_SEARCH_PARAMS, PROBLEM_TABS } from '../constants';
import { useTabSearchParam } from '@/shared/hooks/useTabSearchParam';

export const useProblemTabSearchParam = () =>
  useTabSearchParam(PROBLEM_SEARCH_PARAMS.tab, PROBLEM_TABS.DESCRIPTION.key);
