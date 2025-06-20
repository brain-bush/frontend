import type { Meta, StoryObj } from "@storybook/react";
import { ActivityStats } from "./activityStats.component";
import { getMockUserActivityStats } from "../../mock";

const meta = {
  component: ActivityStats,
  title: "Entities/User/ActivityStats",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    stats: getMockUserActivityStats(),
  },
} satisfies Meta<typeof ActivityStats>;

export default meta;
type Story = StoryObj<typeof ActivityStats>;

export const Default: Story = {};
