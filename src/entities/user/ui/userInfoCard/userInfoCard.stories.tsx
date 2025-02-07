import type { Meta, StoryObj } from '@storybook/react';
import { UserInfoCard } from './userInfoCard.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: UserInfoCard,
  title: 'Entities/User/UserInfoCard',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    user: {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      nickname: faker.person.middleName(),
      avatar: faker.image.avatar(),
      rating: faker.number.int({ max: 1000 }),
      socials: {
        github: faker.internet.url(),
        email: faker.internet.email(),
      },
    },
  },
} satisfies Meta<typeof UserInfoCard>;

export default meta;
type Story = StoryObj<typeof UserInfoCard>;

export const Default: Story = {};
