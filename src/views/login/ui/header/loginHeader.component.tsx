import { ConfigProvider } from 'antd';
import { Header } from 'antd/es/layout/layout';
import Title from 'antd/es/typography/Title';
import styles from './loginHeader.module.scss';

export const LoginHeader = () => {
  return (
    <Header className={styles.container}>
      <ConfigProvider
        theme={{
          token: {
            colorText: '#e4e2e7',
          },
        }}>
        <Title level={5} className={styles.title}>
          Авторизация
        </Title>
      </ConfigProvider>
    </Header>
  );
};
