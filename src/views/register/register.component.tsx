import { Content, Footer } from 'antd/es/layout/layout';
import { AuthHeader } from '@/widgets/authHeader';
import { RegisterPanel } from '@/widgets/registerPanel';
import { OauthPanel } from '@/features/oauth';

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
