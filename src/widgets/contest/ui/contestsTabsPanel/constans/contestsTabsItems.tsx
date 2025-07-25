import { ContestsTabItemContainer } from '../ui';
import { type TabsProps } from 'antd';
import { ContestsAvailableList } from '../../contestsAvailableList';
import { CONTESTS_TABS } from '@/entities/contest/constants';

export const contestsTabsItems: TabsProps['items'] = [
  {
    ...CONTESTS_TABS.AVAILABLE,
    children: (
      <ContestsTabItemContainer>
        <ContestsAvailableList type="available" />
      </ContestsTabItemContainer>
    ),
  },
  {
    ...CONTESTS_TABS.ENDED,
    children: (
      <ContestsTabItemContainer>
        <ContestsAvailableList type="ended" />
      </ContestsTabItemContainer>
    ),
  },
  {
    ...CONTESTS_TABS.HISTORY,
    children: (
      <ContestsTabItemContainer>
        <ContestsAvailableList type="history" />
      </ContestsTabItemContainer>
    ),
  },
  {
    ...CONTESTS_TABS.RATING,
    children: <ContestsTabItemContainer></ContestsTabItemContainer>,
  },
];
