'use client';

import type { UserInfoProps } from './userInfo.types';
import { Flex } from 'antd';
import { UserInfoConfigProvider } from './userInfo.providers';
import { EditProfileBtn, UserInfoCard, UserSocialsList } from '@/entities/user';
import { useIsCurrentUser, useProfileParams } from '@/features/profile/hooks';
import { useGetUserProfileQuery } from '@/features/profile/api';

export const UserInfo = ({ className }: UserInfoProps) => {
  const { nickname } = useProfileParams();
  const { data, isSuccess } = useGetUserProfileQuery(nickname);
  const isCurrentUser = useIsCurrentUser();

  if (!isSuccess || !data) return null;

  const { user } = data;

  const isEditProfileBtnHidden = true;

  return (
    <UserInfoConfigProvider>
      <Flex vertical gap="large" className={className}>
        <UserInfoCard user={user} />
        {isCurrentUser && (
          <>
            <UserSocialsList socials={user.socials} nickname={user.nickname} />
            {!isEditProfileBtnHidden && <EditProfileBtn />}
          </>
        )}
      </Flex>
    </UserInfoConfigProvider>
  );
};
