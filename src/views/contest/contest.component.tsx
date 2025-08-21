import { GeneralLayout } from '@/shared/ui';
import { ContestPanel } from '@/widgets/contest';

export const Contest = () => {
  return (
    <GeneralLayout
      sider={{
        toRender: (
          <div
            style={{
              height: 'calc(100dvh - 60px - 24px - 24px - 16px - 16px)',
              color: 'var(--text)',
            }}>
            Здесь будет чат с организатором
          </div>
        ),
        type: 'right',
      }}
      width="xxl">
      <ContestPanel />
    </GeneralLayout>
  );
};
