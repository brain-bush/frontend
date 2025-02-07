import { PrivacyAgreement } from '@/shared/ui';
import { Footer } from 'antd/es/layout/layout';
import styles from './loginFooter.module.scss';

export const LoginFooter = () => {
  return (
    <Footer className={styles.container}>
      <PrivacyAgreement context="login" />
    </Footer>
  );
};
