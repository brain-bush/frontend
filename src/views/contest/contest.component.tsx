import { GeneralLayout } from '@/shared/ui';
import { ContestPanel } from '@/widgets/contest';
import { Flex } from 'antd';

export const Contest = () => {
  return (
    <GeneralLayout
      sider={{
        toRender: (
          <Flex
            align="center"
            justify="center"
            style={{
              height: 'calc(100dvh - 60px - 102px - 24px - 24px - 16px - 16px)',
              color: 'var(--text)',
            }}>
            Здесь будет чат с организатором
          </Flex>
        ),
        type: 'right',
      }}
      width="xxl">
      <ContestPanel />
    </GeneralLayout>
  );
};
