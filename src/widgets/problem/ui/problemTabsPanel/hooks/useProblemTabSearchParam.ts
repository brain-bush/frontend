'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useCallback, useEffect } from 'react';
import { PROBLEM_SEARCH_PARAMS } from '@/entities/problem/constants';
import { tabsItems } from '../constants';

export const useProblemTabSearchParam = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialTab =
    searchParams.get(PROBLEM_SEARCH_PARAMS.tab) ?? tabsItems![0].key;

  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = useCallback(
    (tabKey: string) => {
      setActiveTab(tabKey);

      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set(PROBLEM_SEARCH_PARAMS.tab, tabKey);
      router.replace(`?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, router]
  );

  useEffect(() => {
    const tabFromUrl = searchParams.get(PROBLEM_SEARCH_PARAMS.tab);
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  return { activeTab, handleTabChange };
};
