import type { Meta, StoryObj } from "@storybook/react";
import { PolicyAgreement } from "./policyAgreement.component";

const meta = {
  component: PolicyAgreement,
  title: "Shared/PolicyAgreement",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    context: "login",
  },
} satisfies Meta<typeof PolicyAgreement>;

export default meta;
type Story = StoryObj<typeof PolicyAgreement>;

export const Default: Story = {};
