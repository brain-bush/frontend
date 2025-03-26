import type { Meta, StoryObj } from '@storybook/react';
import { RatingCount } from './ratingCount.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: RatingCount,
  title: 'Shared/RatingCount',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    value: faker.number.int({ max: 1500 }),
  },
} satisfies Meta<typeof RatingCount>;

export default meta;
type Story = StoryObj<typeof RatingCount>;

export const Default: Story = {};
