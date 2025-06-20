import { UserInfo, UserAnalytics } from "@/widgets/profile";
import { GeneralLayout } from "@/shared/ui";

export const Profile = () => {
  return (
    <GeneralLayout sider={{ toRender: <UserInfo />, type: "left" }}>
      <UserAnalytics />
    </GeneralLayout>
  );
};
