import { GeneralLayout } from '@/shared/ui';
import { ContestMonitorTable } from '@/features/contest';

export const ContestMonitor = () => {
  return (
    <GeneralLayout width="xxl">
      <ContestMonitorTable />
    </GeneralLayout>
  );
};
