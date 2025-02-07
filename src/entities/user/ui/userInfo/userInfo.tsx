import { Flex, Typography, Button, Avatar } from 'antd';
import { GithubOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';
import { ROUTER_PATHS } from '@/shared/constants';
import { IconText, RatingCount } from '@/shared/ui';
import { UserInfoConfigProvider } from './userInfo.providers';
import { getFullName } from '../../';
import type { UserInfoProps } from './userInfo.types';
import Link from 'next/link';
import styles from './userInfo.module.scss';

const { Text, Title } = Typography;

export const UserInfo = ({ user, isYourProfile }: UserInfoProps) => {
  const fullName = getFullName(user.firstName, user.lastName);

  const isEmailShown = Boolean(isYourProfile && user.email);

  return (
    <UserInfoConfigProvider>
      <Flex vertical gap="large">
        <Flex gap="small">
          <div>
            <Avatar
              shape="square"
              size={76}
              icon={<UserOutlined />}
              src={user.avatar}
              alt={`Аватарка ${user.nickname}`}
            />
          </div>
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
        {isEmailShown && <IconText icon={<MailOutlined />} text={user.email} />}
        {user.github && (
          <Link href={user.github} target="_blank" rel="noopener noreferrer">
            <IconText
              icon={<GithubOutlined />}
              text={user.nickname}
              className={styles.githubIconText}
            />
          </Link>
        )}
        <Link
          href={ROUTER_PATHS.HOME + ROUTER_PATHS.SETTINGS}
          legacyBehavior
          passHref>
          {isYourProfile && (
            <Button block size="large">
              Редактировать профиль
            </Button>
          )}
        </Link>
      </Flex>
    </UserInfoConfigProvider>
  );
};
