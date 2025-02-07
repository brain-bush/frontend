'use client';

import { RatingHistory, SolvedProblems, UserInfo } from '@/entities/user';
import { GeneralLayout } from '@/shared/ui';
import { Flex } from 'antd';

const mockUser = {
  firstName: 'Иван',
  lastName: 'Иванов',
  nickname: 'ivan_dev',
  avatar: 'https://example.com/avatar.jpg',
  rating: 421,
  email: 'ivan@example.com',
  github: 'https://github.com/ivan_dev',
};

const mockProblems = {
  total: 8932,
  totalSolved: 190,
  attempts: 23,
  easy: {
    count: 4323,
    solved: 130,
  },
  medium: {
    count: 2013,
    solved: 56,
  },
  hard: {
    count: 2598,
    solved: 15,
  },
};

export const Profile = () => {
  return (
    <GeneralLayout
      sider={<UserInfo user={mockUser} isYourProfile />}
      siderType="left">
      <Flex gap="middle">
        <SolvedProblems problems={mockProblems} />
        <RatingHistory />
      </Flex>
    </GeneralLayout>
  );
};
