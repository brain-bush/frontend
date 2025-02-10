import type { Meta, StoryObj } from '@storybook/react';
import { UserSocialsList } from './userSocialsList.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: UserSocialsList,
  title: 'Entities/User/UserSocialsList',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    nickname: faker.internet.displayName(),
    socials: {
      github: faker.internet.url(),
      email: faker.internet.email(),
    },
  },
} satisfies Meta<typeof UserSocialsList>;

export default meta;
type Story = StoryObj<typeof UserSocialsList>;

export const Default: Story = {};
