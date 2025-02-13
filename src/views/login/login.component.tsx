import { Content, Footer } from 'antd/es/layout/layout';
import { AuthHeader } from '@/widgets/authHeader';
import { LoginPanel } from '@/widgets/loginPanel';
import { OauthPanel } from '@/widgets/oauthPanel';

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
