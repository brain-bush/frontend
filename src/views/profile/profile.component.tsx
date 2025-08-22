import { UserInfo, UserAnalytics } from '@/widgets/profile';
import { GeneralLayout } from '@/shared/ui';
import { Flex } from 'antd';
import { ProfileTabsPanel } from '@/widgets/profile';

export const Profile = () => {
  return (
    <GeneralLayout sider={{ toRender: <UserInfo />, type: 'left' }}>
      <Flex vertical gap="middle">
        <UserAnalytics />
        <ProfileTabsPanel />
      </Flex>
    </GeneralLayout>
  );
};
