import type { SuccessAlertProps } from './successAlert.types';
import { Alert } from 'antd';
import { SuccessAlertConfigProvider } from './successAlert.providers';
import { CheckCircleOutlined } from '@ant-design/icons';

export const SuccessAlert = ({ ...props }: SuccessAlertProps) => {
  return (
    <SuccessAlertConfigProvider>
      <Alert
        message="Success"
        type="success"
        icon={<CheckCircleOutlined />}
        showIcon
        {...props}
      />
    </SuccessAlertConfigProvider>
  );
};
