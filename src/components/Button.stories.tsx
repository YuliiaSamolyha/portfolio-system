import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
      description: "Вигляд кнопки",
    },
    size: {
      control: "select",
      options: ["md", "lg"],
      description: "Розмір: звичайний або великий",
    },
    disabled: {
      control: "boolean",
      description: "Вимкнена (aria-disabled), лишається у фокусі",
    },
    disabledReason: {
      control: "text",
      description: "Пояснення під вимкненою кнопкою",
    },
  },
  args: {
    children: "Написати",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Кнопка недоступна, поки не заповнено форму.",
  },
  parameters: {
    docs: {
      description: {
        component: `
Кнопка дизайн-системи для головних і другорядних дій на сторінці.

### Параметри
| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненою кнопкою | немає |

Решта атрибутів кнопки (\`onClick\`, \`type\`, \`aria-label\`) передаються далі.

### Варіанти і стани
- **primary**: заливка \`accent\`, рамка \`accent\`, текст \`ink\`. Контраст тексту до заливки 6,12:1.
- **secondary**: без заливки, рамка \`accent\` (той самий колір, що заливка primary; контраст рамки до фону 1,53:1 — свідоме рішення власниці), текст \`ink\`.
- **hover**: в обох варіантів заливка стає \`line\` (жовтуватою), рамка лишається \`accent\`. Контраст тексту \`ink\` на \`line\` 7,47:1.
- **focus** (клавіша Tab): контур 4px \`ink\`, контраст до фону 9,38:1.
- **disabled**: заливка \`surface\`, рамка \`line\`, текст \`ink-muted\` (6,76:1). Зроблена через \`aria-disabled\`, тому лишається у фокусі. Клік нічого не робить. Якщо задано \`disabledReason\`, пояснення стоїть під кнопкою й зв'язане з нею через \`aria-describedby\`.
- **Розміри**: \`md\` — відступи \`px-6 py-2\`, \`lg\` — \`px-8 py-3\`. Текст \`text-control\`, шрифт \`font-head\`.

### Токени
Кольори: \`accent\`, \`line\`, \`surface\`, \`ink\`, \`ink-muted\` (текст пояснення й disabled). Текст: \`text-control\`, \`font-head\`; пояснення: \`text-body\`, \`font-body\`. Радіус: \`rounded-control\`. Відступи: \`p-2\`, \`p-3\`, \`p-6\`, \`p-8\`, \`gap-2\`.

### Коли використовувати
- **primary** — одна головна дія в блоці («Написати»).
- **secondary** — додаткова дія поруч («Дивитись кейси»).
- **disabled** — коли дія тимчасово недоступна; завжди пиши в \`disabledReason\`, чому.
- Для переходу на іншу сторінку краще посилання, а не кнопка.

### Як брати в код
\`\`\`tsx
import { Button } from "@/components/Button";

<Button>Написати</Button>
<Button variant="secondary" size="lg">Дивитись кейси</Button>
<Button disabled disabledReason="Спершу заповніть форму.">Надіслати</Button>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
