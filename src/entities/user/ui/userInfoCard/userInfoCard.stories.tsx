import type { Meta, StoryObj } from "@storybook/react";
import { UserInfoCard } from "./userInfoCard.component";
import { getMockUser } from "../../mock";

const meta = {
  component: UserInfoCard,
  title: "Entities/User/UserInfoCard",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    user: getMockUser("Artem"),
  },
} satisfies Meta<typeof UserInfoCard>;

export default meta;
type Story = StoryObj<typeof UserInfoCard>;

export const Default: Story = {};
