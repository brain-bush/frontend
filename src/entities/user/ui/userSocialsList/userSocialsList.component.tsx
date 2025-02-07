import type { UserSocialsListProps } from './userSocialsList.types';
import { Flex } from 'antd';
import { IconText } from '@/shared/ui';
import { GithubOutlined, MailOutlined } from '@ant-design/icons';
import Link from 'next/link';
import styles from './userSocialsList.module.scss';

export const UserSocialsList = ({
  socials,
  nickname,
  className,
}: UserSocialsListProps) => {
  return (
    <Flex component="ul" vertical gap="large" className={className}>
      {socials.email && (
        <IconText
          component="li"
          icon={<MailOutlined />}
          text={socials.email}
          className={styles.item}
        />
      )}
      {socials.github && (
        <Link href={socials.github} target="_blank" rel="noopener noreferrer">
          <IconText
            component="li"
            icon={<GithubOutlined />}
            text={nickname}
            className={styles.item}
          />
        </Link>
      )}
    </Flex>
  );
};
