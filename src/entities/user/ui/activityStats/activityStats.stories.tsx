import type { Meta, StoryObj } from '@storybook/react';
import { ActivityStats } from './activityStats.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: ActivityStats,
  title: 'Entities/User/ActivityStats',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    stats: {
      totalSent: faker.number.int({ max: 1000 }),
      maxSeries: faker.number.int({ max: 1000 }),
      totalActiveDays: faker.number.int({ max: 1000 }),
    },
  },
} satisfies Meta<typeof ActivityStats>;

export default meta;
type Story = StoryObj<typeof ActivityStats>;

export const Default: Story = {};
