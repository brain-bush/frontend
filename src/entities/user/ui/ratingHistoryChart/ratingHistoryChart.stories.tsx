import type { Meta, StoryObj } from '@storybook/react';
import { RatingHistoryChart } from './ratingHistoryChart.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: RatingHistoryChart,
  title: 'Entities/User/RatingHistoryChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    data: [
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
      {
        date: faker.date.past().toISOString(),
        value: faker.number.int({ max: 1000 }),
      },
    ],
  },
} satisfies Meta<typeof RatingHistoryChart>;

export default meta;
type Story = StoryObj<typeof RatingHistoryChart>;

export const Default: Story = {};
