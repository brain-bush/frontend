import { LoginPanel } from '@/widgets/authPanel';
import { LoginHeader, LoginFooter } from './ui';
import { ConfigProvider, Divider } from 'antd';
import { Content } from 'antd/es/layout/layout';

export const Login = () => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Divider: {
            margin: 0,
            marginLG: 0,
            colorSplit: 'rgba(228, 226, 231, 0.05)',
          },
          Layout: {
            headerPadding: 24,
            headerBg: 'rgba(228, 226, 231, 0.03)',
            footerPadding: 24,
          },
        },
      }}>
      <div>
        <LoginHeader />
        <Divider />
        <Content>
          <LoginPanel />
        </Content>
        <LoginFooter />
      </div>
    </ConfigProvider>
  );
};
