'use client';

import { GeneralLayout } from '@/shared/ui';
import { ContestsTabsPanel } from '@/widgets/contest';

export const Contests = () => {
  return (
    <GeneralLayout
      sider={{
        toRender: (
          <div
            style={{
              height: 'calc(100dvh - 60px - 24px - 24px - 16px - 16px)',
            }}>
            Здесь будет рейтинг
          </div>
        ),
        type: 'right',
      }}
      width="xxl">
      <ContestsTabsPanel />
    </GeneralLayout>
  );
};
