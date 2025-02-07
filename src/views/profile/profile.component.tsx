import { UserInfo, UserAnalytics } from '@/widgets/profile';
import { GeneralLayout } from '@/shared/ui';

export const Profile = () => {
  return (
    <GeneralLayout sider={<UserInfo />} siderType="left">
      <UserAnalytics />
    </GeneralLayout>
  );
};
