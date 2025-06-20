"use client";

import type { UserInfoProps } from "./userInfo.types";
import { Button, Flex } from "antd";
import { EditProfileBtn, UserInfoCard, UserSocialsList } from "@/entities/user";
import {
  useIsCurrentUser,
  useProfileParams,
  LogoutBtn,
} from "@/features/profile";
import { useGetUserProfileQuery } from "@/features/profile";

export const UserInfo = ({ className }: UserInfoProps) => {
  const { nickname } = useProfileParams();
  const { data, isSuccess } = useGetUserProfileQuery(nickname);
  const isCurrentUser = useIsCurrentUser();
  if (!isSuccess || !data) return null;
  console.log("nickname, ", data);

  const { user } = data;

  return (
    <Flex vertical gap="large" className={className}>
      <Button
        onClick={() => {
          console.log("data", data);
        }}
      >
        Click!
      </Button>
      <UserInfoCard user={user} />
      {isCurrentUser && (
        <>
          <UserSocialsList socials={user.socials} nickname={user.nickname} />
          <Flex vertical gap="small">
            <EditProfileBtn disabled />
            <LogoutBtn />
          </Flex>
        </>
      )}
    </Flex>
  );
};
