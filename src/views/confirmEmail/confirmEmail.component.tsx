import { AuthHeader, ConfirmEmailPanel } from '@/widgets/auth';
import { Content } from 'antd/es/layout/layout';

export const ConfirmEmail = () => {
  return (
    <div>
      <AuthHeader title="Введите код" />
      <Content>
        <ConfirmEmailPanel />
      </Content>
    </div>
  );
};
