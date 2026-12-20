import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProcessCard } from "./ProcessCard";

const meta = {
  title: "Components/ProcessCard",
  component: ProcessCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Назва кроку" },
    description: { control: "text", description: "Короткий опис кроку" },
  },
  args: {
    title: "01 · Дослідження",
    description:
      "Аналіз конкурентів і сайту для виявлення сильних сторін та проблем інтерфейсу",
  },
  parameters: {
    docs: {
      description: {
        component:
          "Картка кроку процесу роботи: назва й текст, без обкладинки й посилання. Фон `surface`, лінії `line` зверху й знизу, лівий padding 8, нижній 56 (токен `card-end`, клас `pb-card-end`). Токени: `text-heading`, `text-body`, `ink`, `ink-muted`. Для робіт з обкладинкою є `WorkCard`.",
      },
    },
  },
} satisfies Meta<typeof ProcessCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
