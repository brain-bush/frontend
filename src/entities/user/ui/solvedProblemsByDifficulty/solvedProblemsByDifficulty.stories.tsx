import type { Meta, StoryObj } from '@storybook/react';
import { SolvedProblemsByDifficulty } from './solvedProblemsByDifficulty.component';
import { faker } from '@faker-js/faker';

const meta = {
  component: SolvedProblemsByDifficulty,
  title: 'Entities/User/SolvedProblemsByDifficulty',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    difficulty: 'Easy',
    problemProgress: {
      count: faker.number.int({ max: 1000 }),
      solved: faker.number.int({ max: 1000 }),
    },
  },
} satisfies Meta<typeof SolvedProblemsByDifficulty>;

export default meta;
type Story = StoryObj<typeof SolvedProblemsByDifficulty>;

export const Default: Story = {};
