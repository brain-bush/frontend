import type { IconTextProps } from "./iconText.types";
import { Flex } from "antd";
import Text from "antd/es/typography/Text";

export const IconText = ({ icon, text, ...props }: IconTextProps) => {
  return (
    <Flex gap="small" align="center" {...props}>
      {icon}
      <Text>{text}</Text>
    </Flex>
  );
};
