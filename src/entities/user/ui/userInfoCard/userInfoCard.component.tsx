import { Avatar, Flex } from "antd";
import type { UserInfoCardProps } from "./userInfoCard.types";
import { UserOutlined } from "@ant-design/icons";
import { getFullName } from "../../lib";
import { RatingCount } from "@/shared/ui";
import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";
import styles from "./userInfoCard.module.scss";

export const UserInfoCard = ({ user, className }: UserInfoCardProps) => {
  const fullName = getFullName(user.firstName, user.lastName);

  return (
    <Flex gap="small" className={className}>
      <Flex>
        <Avatar
          shape="square"
          size={76}
          icon={<UserOutlined />}
          src={user.avatar}
          alt={`Аватарка ${user.nickname}`}
        />
      </Flex>
      <Flex vertical justify="space-between">
        <Flex vertical>
          <Title level={5} className={styles.fullName}>
            {fullName}
          </Title>
          <Text>{user.nickname}</Text>
        </Flex>
        <RatingCount value={user.rating} />
      </Flex>
    </Flex>
  );
};
