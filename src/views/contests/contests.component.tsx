'use client';

import { ConstestsFiltersForm } from '@/features/contest';
import { GeneralLayout } from '@/shared/ui';
import { ContestsTabsPanel } from '@/widgets/contest';

export const Contests = () => {
  return (
    <GeneralLayout
      sider={{
        toRender: <ConstestsFiltersForm />,
        type: 'right',
      }}
      width="xxl">
      <ContestsTabsPanel />
    </GeneralLayout>
  );
};
