import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Головна", href: "#home" },
  { label: "Кейси", href: "#cases" },
  { label: "Про мене", href: "#about" },
  { label: "Контакти", href: "#contacts" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="min-h-64">
        <Story />
        <p className="mt-6 font-body text-body text-ink-muted">
          Контент сторінки під меню: відкрите меню лягає поверх нього й не
          зсуває його вниз.
        </p>
      </div>
    ),
  ],
  argTypes: {
    active: {
      control: "select",
      options: [undefined, ...items.map((item) => item.href)],
      description: "href активного пункту (поточна сторінка)",
    },
    items: {
      control: "object",
      description:
        "Пункти меню: label, href, а також disabled і disabledReason для вимкненого пункту",
    },
    label: { control: "text", description: "Підпис навігації для скрінрідерів" },
  },
  args: {
    items,
    active: "#home",
    label: "Головне меню",
  },
  parameters: {
    docs: {
      description: {
        component: `
Навігація сайту: пункти меню. На широкому екрані пункти стоять в ряд, на вузькому згортаються в кнопку «Меню».

### Параметри
| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`items\` | масив \`{ label, href, disabled?, disabledReason? }\` | обов'язковий |
| \`active\` | \`href\` активного пункту | немає |
| \`label\` | підпис навігації для скрінрідерів | «Головне меню» |

### Варіанти і стани
- **default**: текст \`ink\`, прозора лінія під пунктом.
- **hover**: заливка \`line\`. Контраст тексту \`ink\` на \`line\` 7,47:1.
- **focus** (клавіша Tab): контур 4px \`ink\`, контраст до фону 9,38:1 (мінімум 3:1).
- **disabled** (\`disabled: true\` у пункті в \`items\`): \`aria-disabled\`, пункт лишається у фокусі, клік нічого не робить, hover немає, текст \`ink-muted\`, курсор \`not-allowed\`. Якщо задано \`disabledReason\`, пояснення стоїть під пунктом і зв'язане через \`aria-describedby\`.
- **активний пункт**: лінія 2px \`ink\` під пунктом і \`aria-current="page"\`. Позначений не лише кольором, а й лінією.
- **вузький екран** (Viewport у тулбарі Storybook, ширина до 768px): меню згорнуте в кнопку «Меню». Відкрите меню — панель поверх контенту (рамка \`accent\`, фон \`canvas\`), сторінка не зсувається. Закривається Escape (фокус повертається на кнопку), клацанням поза меню, вибором пункту або повторним натисканням кнопки. Стан передає \`aria-expanded\`.

### Токени
Кольори: \`ink\`, \`line\`, \`accent\`, \`canvas\`. Текст: \`text-control\`, \`font-head\`. Радіус: \`rounded-control\`. Відступи: \`p-2\`, \`p-3\`, \`p-4\`, \`p-6\`, \`gap-2\`, \`gap-6\`, \`mt-2\`. Брейкпоінт: \`desktop:\` (від 861px).

### Коли використовувати
- Одна навігація в шапці кожної сторінки.
- Не для дій на сторінці: для них є кнопка.
- Не клади більше 5–6 пунктів: на вузькому екрані вони йдуть стовпчиком.

### Як брати в код
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  active="/cases"
  items={[
    { label: "Головна", href: "/" },
    { label: "Кейси", href: "/cases" },
  ]}
/>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
