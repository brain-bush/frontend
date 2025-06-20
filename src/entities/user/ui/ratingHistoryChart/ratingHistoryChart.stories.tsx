import type { Meta, StoryObj } from "@storybook/react";
import { RatingHistoryChart } from "./ratingHistoryChart.component";
import { getMockUserRatingHistoryUserMetric } from "../../mock";

const meta = {
  component: RatingHistoryChart,
  title: "Entities/User/RatingHistoryChart",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    data: getMockUserRatingHistoryUserMetric(),
  },
} satisfies Meta<typeof RatingHistoryChart>;

export default meta;
type Story = StoryObj<typeof RatingHistoryChart>;

export const Default: Story = {};
