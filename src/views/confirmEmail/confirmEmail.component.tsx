import { AuthHeader } from '@/widgets/authHeader';
import { ConfirmEmailPanel } from '@/widgets/confirmEmailPanel';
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
