import type { Meta, StoryObj } from "@storybook/react";
import { LogoutBtn } from "./logoutBtn.component";

const meta = {
  component: LogoutBtn,
  title: "Entities/User/LogoutBtn",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {},
} satisfies Meta<typeof LogoutBtn>;

export default meta;
type Story = StoryObj<typeof LogoutBtn>;

export const Default: Story = {};
