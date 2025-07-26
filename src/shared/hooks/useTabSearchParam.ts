'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useCallback, useEffect } from 'react';

/**
 * Custom React hook for synchronizing the active tab with a URL search parameter.
 * Useful for persisting tab state across reloads and enabling deep linking.
 *
 * @param {string} paramName - The name of the URL search parameter to sync with. For example: `'tab'`.
 * @param {string} defaultTabKey - The fallback tab key if the URL does not contain the parameter.
 *
 * @returns {{
 *   activeTab: string,
 *   handleTabChange: (tabKey: string) => void
 * }} An object containing the current active tab and a function to update it.
 *
 * @example
 * const { activeTab, handleTabChange } = useTabSearchParam('tab', 'overview');
 */
export const useTabSearchParam = (paramName: string, defaultTabKey: string) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialTab = searchParams.get(paramName) ?? defaultTabKey;

  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = useCallback(
    (tabKey: string) => {
      setActiveTab(tabKey);

      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set(paramName, tabKey);
      router.replace(`?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, router]
  );

  useEffect(() => {
    const tabFromUrl = searchParams.get(paramName);
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return { activeTab, handleTabChange };
};
