import type { Meta, StoryObj } from '@storybook/react';
import { BackLink } from './backLink.component';

const meta = {
  component: BackLink,
  title: 'Features/Contest/BackLink',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {},
} satisfies Meta<typeof BackLink>;

export default meta;
type Story = StoryObj<typeof BackLink>;

export const Default: Story = {};
