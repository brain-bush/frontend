import type { Meta, StoryObj } from '@storybook/react';
import { BackToContestLink } from './backToContestLink.component';

const meta = {
  component: BackToContestLink,
  title: 'Features/Contest/BackToContestLink',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {},
} satisfies Meta<typeof BackToContestLink>;

export default meta;
type Story = StoryObj<typeof BackToContestLink>;

export const Default: Story = {};
