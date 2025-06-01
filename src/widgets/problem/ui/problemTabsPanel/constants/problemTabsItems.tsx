import type { TabsPropsExcludeUndefined } from '@/shared/types';
import { PROBLEM_TABS } from '@/entities/problem';
import { ProblemDescription } from '../../problemDescription';
import { ProblemSolutionsPanel } from '../../problemSolutionsPanel';
import { ProblemTabItemContainer } from '../ui';

export const problemTabsItems: TabsPropsExcludeUndefined = [
  {
    ...PROBLEM_TABS.DESCRIPTION,
    children: (
      <ProblemTabItemContainer>
        <ProblemDescription />
      </ProblemTabItemContainer>
    ),
  },
  {
    ...PROBLEM_TABS.SOLUTIONS,
    children: (
      <ProblemTabItemContainer>
        <ProblemSolutionsPanel />
      </ProblemTabItemContainer>
    ),
  },
];
