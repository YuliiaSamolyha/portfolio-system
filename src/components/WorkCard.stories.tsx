import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WorkCard } from "./WorkCard";
import cover from "@/assets/work-cover-example.jpg";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Назва роботи" },
    description: { control: "text", description: "Короткий опис роботи" },
    href: { control: "text", description: "Куди веде картка" },
    kind: {
      control: "select",
      options: [undefined, "team", "solo"],
      description: "Позначка: командна чи індивідуальна робота",
    },
    coverAlt: {
      control: "text",
      description: "Опис обкладинки для скринрідерів (порожній, якщо декор)",
    },
    cover: { control: false, description: "Імпортована картинка з src/assets" },
    disabled: {
      control: "boolean",
      description: "Вимкнена картка: лишається у фокусі, клік нічого не робить",
    },
    disabledReason: {
      control: "text",
      description: "Пояснення в картці, чому вона недоступна",
    },
  },
  args: {
    cover,
    coverAlt: "Приклад обкладинки: макет сторінки в жовтих кольорах",
    title: "Редизайн мобільного застосунку",
    description: "Мобільний застосунок для швидких покупок.",
    href: "#",
    kind: "team",
    disabled: false,
    disabledReason: "Кейс ще в роботі, скоро з'явиться.",
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Картка роботи для списку кейсів: обкладинка, тип роботи, назва, значення проєкту. Уся картка є одним посиланням.

### Параметри
| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`cover\` | імпортована картинка з \`src/assets/\` | обов'язковий |
| \`coverAlt\` | опис обкладинки | порожній (декор) |
| \`title\` | назва роботи | обов'язковий |
| \`description\` | значення проєкту | обов'язковий |
| \`href\` | адреса переходу | обов'язковий |
| \`kind\` | \`team\` («Командна робота»), \`solo\` («Індивідуальна робота») | немає позначки |
| \`disabled\` | \`true\` вимикає картку | \`false\` |
| \`disabledReason\` | пояснення в картці, чому вона недоступна | немає |

Решта атрибутів посилання (\`aria-label\`, \`target\`) передаються далі.

### Варіанти і стани
Варіантів немає, одна картка. Стани:
- **default**: фон \`surface\`, лінії \`line\` лише зверху й знизу, рамки навколо немає.
- **hover**: фон стає \`line\`. Контраст тексту \`ink-muted\` до \`line\` 5,46:1.
- **focus** (клавіша Tab): контур 4px \`ink\`, контраст до фону не менше 3:1 (9,25:1 до \`surface\`, 7,47:1 до \`line\`).
- **disabled**: \`aria-disabled\`, картка лишається у фокусі, клік нічого не робить, hover немає, курсор \`not-allowed\`, назва \`ink-muted\`. Якщо задано \`disabledReason\`, пояснення стоїть у картці під описом (\`ink\`) і зв'язане через \`aria-describedby\`.
- Обкладинка завжди в пропорції \`aspect-cover\` (4:3), зайве обрізається. Текст має лівий відступ 8px (\`pl-2\`).
- Якщо задано \`kind\`, над назвою стоїть позначка типу роботи: \`text-caption\`, \`font-head\`, колір \`ink-muted\`.

### Токени
Кольори: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`. Текст: \`text-heading\` + \`font-head\` (назва), \`text-body\` + \`font-body\` (опис). Радіус: \`rounded-card\`. Пропорція: \`aspect-cover\`. Відступи: \`gap-4\`, \`gap-2\`, \`pl-2\`, \`pr-2\`, \`pb-8\`.

### Коли використовувати
- У списку робіт на головній і на сторінці кейсів.
- Не для дії на сторінці (це \`Button\`) і не для картки без переходу: вона завжди клікабельна.

### Як брати в код
\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";
import cover from "@/assets/work-cover-example.jpg";

<WorkCard
  cover={cover}
  coverAlt="Макет застосунку"
  title="Редизайн мобільного застосунку"
  description="Спростила шлях користувача."
  href="/cases/app"
/>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
