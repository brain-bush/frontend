import { GeneralLayout } from '@/shared/ui';
import { ContestMonitorTable } from '@/widgets/contest';

export const ContestMonitor = () => {
  return (
    <GeneralLayout width="xxl">
      <ContestMonitorTable />
    </GeneralLayout>
  );
};
