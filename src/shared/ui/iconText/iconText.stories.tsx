import type { Meta, StoryObj } from "@storybook/react";
import { MailOutlined } from "@ant-design/icons";
import { IconText } from "./iconText.component";
import { faker } from "@faker-js/faker";

const meta = {
  component: IconText,
  title: "Shared/IconText",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    text: faker.lorem.sentence({ min: 2, max: 3 }),
    icon: <MailOutlined />,
  },
} satisfies Meta<typeof IconText>;

export default meta;
type Story = StoryObj<typeof IconText>;

export const Default: Story = {};
