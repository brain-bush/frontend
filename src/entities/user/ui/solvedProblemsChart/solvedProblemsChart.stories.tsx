import type { Meta, StoryObj } from '@storybook/react';
import { SolvedProblemsChart } from './solvedProblemsChart.component';
import { getMockProblemsUserMetric } from '../../mock/utils';

const meta = {
  component: SolvedProblemsChart,
  title: 'Entities/User/SolvedProblemsChart',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    problems: getMockProblemsUserMetric(),
  },
} satisfies Meta<typeof SolvedProblemsChart>;

export default meta;
type Story = StoryObj<typeof SolvedProblemsChart>;

export const Default: Story = {};
