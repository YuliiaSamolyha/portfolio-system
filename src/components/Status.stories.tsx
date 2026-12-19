import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Status } from "./Status";

const meta = {
  title: "Components/Status",
  component: Status,
  tags: ["autodocs"],
  args: { children: "Відкрита до проєктної співпраці та Junior full-time" },
  parameters: {
    docs: {
      description: {
        component:
          "Статус доступності: зелений індикатор (`online`, `rounded-full`) і текст `text-status`, колір `ink-muted`. Індикатор декоративний (`aria-hidden`).",
      },
    },
  },
} satisfies Meta<typeof Status>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
