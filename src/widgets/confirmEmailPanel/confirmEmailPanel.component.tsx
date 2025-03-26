import { ConfirmEmailForm } from '@/features/confirmEmailForm';
import Paragraph from 'antd/es/typography/Paragraph';
import styles from './confirmEmailPanel.module.scss';
import { ConfigProvider } from 'antd';

export const ConfirmEmailPanel = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 20,
        },
      }}>
      <div className={styles.container}>
        <Paragraph className={styles.hint}>
          Код для подтверждения личности был отправлен на ваш e-mail адрес
        </Paragraph>
        <ConfirmEmailForm />
      </div>
    </ConfigProvider>
  );
};
