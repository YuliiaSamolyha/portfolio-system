import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionCaption } from "./SectionCaption";

const meta = {
  title: "Components/SectionCaption",
  component: SectionCaption,
  tags: ["autodocs"],
  argTypes: {
    number: { control: "text", description: "Номер секції" },
    title: { control: "text", description: "Назва секції" },
  },
  args: { number: "01", title: "Головна сторінка" },
  parameters: {
    docs: {
      description: {
        component:
          "Підпис секції у форматі «[ 01 ] Назва». Токени: `text-caption`, `font-head`, колір `ink`.",
      },
    },
  },
} satisfies Meta<typeof SectionCaption>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
