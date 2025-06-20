import type { Meta, StoryObj } from "@storybook/react";
import { EditProfileBtn } from "./editProfileBtn.component";

const meta = {
  component: EditProfileBtn,
  title: "Entities/User/EditProfileBtn",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {},
} satisfies Meta<typeof EditProfileBtn>;

export default meta;
type Story = StoryObj<typeof EditProfileBtn>;

export const Default: Story = {};
