import { Content, Footer } from "antd/es/layout/layout";
import { AuthHeader, LoginPanel } from "@/widgets/auth";
import { OauthPanel } from "@/features/auth";

export const Login = () => {
  return (
    <div>
      <AuthHeader title="Авторизация" />
      <Content>
        <LoginPanel />
      </Content>
      <Footer>
        <OauthPanel context="login" />
      </Footer>
    </div>
  );
};
