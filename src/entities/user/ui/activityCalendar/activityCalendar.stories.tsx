import type { Meta, StoryObj } from '@storybook/react';
import { ActivityCalendar } from './activityCalendar.component';
import { getMockUserActivities } from '../../mock/utils';

const meta = {
  component: ActivityCalendar,
  title: 'Entities/User/ActivityCalendar',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    activities: getMockUserActivities(),
  },
} satisfies Meta<typeof ActivityCalendar>;

export default meta;
type Story = StoryObj<typeof ActivityCalendar>;

export const Default: Story = {};
