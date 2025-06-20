import { Content, Footer } from "antd/es/layout/layout";
import { AuthHeader, RegisterPanel } from "@/widgets/auth";
import { OauthPanel } from "@/features/auth";

export const Register = () => {
  return (
    <div>
      <AuthHeader title="Регистрация" />
      <Content>
        <RegisterPanel />
      </Content>
      <Footer>
        <OauthPanel context="register" />
      </Footer>
    </div>
  );
};
