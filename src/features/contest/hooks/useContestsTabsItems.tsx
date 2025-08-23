'use client';

import type { TabsProps } from 'antd';
import { useAppSelector } from '@/shared/model';
import {
  useGetContestsListQuery,
  CONTESTS_TABS,
  getFilteredContests,
  selectors,
} from '@/entities/contest';
import { ContestsList } from '../ui';
import type { ComponentType, ReactNode } from 'react';
import { useMemo } from 'react';

type Options = {
  TabContainer: ComponentType<{ children?: ReactNode }>;
};

export const useContestsTabsItems = ({
  TabContainer = ({ children }) => <>{children}</>,
}: Options) => {
  const rawTabs = Object.values(CONTESTS_TABS);

  const { data: contests = [] } = useGetContestsListQuery();

  const filters = useAppSelector(selectors.getFilters);

  const filteredContests = useMemo(
    () => getFilteredContests(contests, filters),
    [contests, filters]
  );

  const contestsTabsItems: TabsProps['items'] = useMemo(
    () =>
      rawTabs.map((tab) => ({
        ...tab,
        children: (
          <TabContainer>
            <ContestsList
              contests={filteredContests[tab.key]}
              cardType="description"
            />
          </TabContainer>
        ),
      })),
    [filteredContests]
  );

  return contestsTabsItems;
};
