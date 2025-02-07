import { Flex, Typography } from 'antd';
import type { IconTextProps } from './iconText.types';

const { Text } = Typography;

export const IconText = ({ icon, text, ...props }: IconTextProps) => {
  return (
    <Flex gap="small" align="center" {...props}>
      {icon}
      <Text>{text}</Text>
    </Flex>
  );
};
