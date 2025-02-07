import type { Meta, StoryObj } from '@storybook/react';
import { SolvedProblemsChart } from './solvedProblemsChart.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: SolvedProblemsChart,
  title: 'Entities/User/SolvedProblemsChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    problems: {
      attempts: faker.number.int({ max: 1000 }),
      total: faker.number.int({ max: 1000 }),
      totalSolved: faker.number.int({ max: 1000 }),
      easy: {
        count: faker.number.int({ max: 1000 }),
        solved: faker.number.int({ max: 1000 }),
      },
      medium: {
        count: faker.number.int({ max: 1000 }),
        solved: faker.number.int({ max: 1000 }),
      },
      hard: {
        count: faker.number.int({ max: 1000 }),
        solved: faker.number.int({ max: 1000 }),
      },
    },
  },
} satisfies Meta<typeof SolvedProblemsChart>;

export default meta;
type Story = StoryObj<typeof SolvedProblemsChart>;

export const Default: Story = {};
