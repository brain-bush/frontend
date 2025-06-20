"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useCallback, useEffect } from "react";
import { PROBLEM_SEARCH_PARAMS, PROBLEM_TABS } from "../constants";

export const useProblemTabSearchParam = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialTab =
    searchParams.get(PROBLEM_SEARCH_PARAMS.tab) ?? PROBLEM_TABS.DESCRIPTION.key;

  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = useCallback(
    (tabKey: string) => {
      setActiveTab(tabKey);

      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set(PROBLEM_SEARCH_PARAMS.tab, tabKey);
      router.replace(`?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, router],
  );

  useEffect(() => {
    const tabFromUrl = searchParams.get(PROBLEM_SEARCH_PARAMS.tab);
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return { activeTab, handleTabChange };
};
