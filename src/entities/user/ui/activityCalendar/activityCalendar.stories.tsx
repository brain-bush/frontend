import type { Meta, StoryObj } from '@storybook/react';
import { ActivityCalendar } from './activityCalendar.component';
import { faker } from '@faker-js/faker';
import type { ActivityLevel } from '../../types';

const meta = {
  component: ActivityCalendar,
  title: 'Entities/User/ActivityCalendar',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    activities: [
      {
        date: faker.date.past().toISOString(),
        count: faker.number.int({ max: 1000 }),
        level: faker.number.int({ min: 0, max: 4 }) as ActivityLevel,
      },
      {
        date: faker.date.past().toISOString(),
        count: faker.number.int({ max: 1000 }),
        level: faker.number.int({ min: 0, max: 4 }) as ActivityLevel,
      },
    ],
  },
} satisfies Meta<typeof ActivityCalendar>;

export default meta;
type Story = StoryObj<typeof ActivityCalendar>;

export const Default: Story = {};
