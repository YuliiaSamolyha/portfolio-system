import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text", description: "Підпис над полем" },
    defaultValue: {
      control: "text",
      description: "Значення поля. Непорожнє значення дає стан «заповнене»",
    },
    placeholder: { control: "text", description: "Підказка в порожньому полі" },
    error: { control: "boolean", description: "Стан помилки" },
    errorText: { control: "text", description: "Текст помилки під полем" },
    disabled: { control: "boolean", description: "Вимкнене поле" },
  },
  args: {
    label: "Ваша пошта",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorText: "Введіть пошту у форматі name@example.com.",
    disabled: false,
  },
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
  parameters: {
    docs: {
      description: {
        component: `
Поле форми: текстове поле з підписом. Підпис завжди над полем.

### Параметри
| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`label\` | текст підпису (обов'язковий) | немає |
| \`defaultValue\` | початкове значення; непорожнє дає стан «заповнене» | порожньо |
| \`placeholder\` | підказка в порожньому полі | немає |
| \`error\` | \`true\`, \`false\` | \`false\` |
| \`errorText\` | текст помилки під полем | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |

Решта атрибутів поля (\`name\`, \`type\`, \`value\`, \`onChange\`, \`required\`) передаються далі.

### Варіанти і стани
- **default**: заливка \`surface\`, межа 2px \`accent\`, текст \`ink\`, підказка \`ink-muted\`. Контраст межі до фону 1,53:1 — свідоме рішення власниці (як у кнопки), вимогу 3:1 для меж полів тут знято.
- **hover**: заливка стає \`line\` (також у заповненого поля й у стані помилки), межа не змінюється. Коли поле у фокусі (під час друкування), заливка завжди \`canvas\`, навіть при наведенні. У вимкненого поля hover немає.
- **focus** (клік або Tab): контур 4px \`accent\` з відступом 2px.
- **заповнене**: заливка \`canvas\` (замість \`surface\`), межа \`accent\`, значення в тексті \`ink\`. У Controls задай \`defaultValue\`; поле перемальовується.
- **помилка** (\`error\`): заливка \`canvas\`, межа \`danger\`, під полем іконка помилки й текст \`errorText\` кольором \`danger\`. Поле отримує \`aria-invalid\`, текст зв'язаний через \`aria-describedby\`. Іконка не єдиний сигнал: є й текст.
- **disabled**: заливка \`canvas\`, межа \`ink-muted\`, текст \`ink-muted\`, курсор «заборонено». Поле не фокусується. Помилка у вимкненому полі не показується.

### Токени
Кольори: \`canvas\`, \`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`, \`danger\`. Текст: \`text-body\`, \`font-body\` (поле й помилка), \`text-control\`, \`font-head\` (підпис). Радіус: \`rounded-control\`. Відступи: \`px-4\`, \`py-3\`, \`gap-2\`.

### Коли використовувати
- Будь-яке коротке текстове введення у формі: ім'я, пошта, тема.
- Помилку показуй після спроби відправити або після виходу з поля, з поясненням, як виправити.
- Для довгого тексту потрібне окреме поле (textarea), цей компонент для нього не підходить.

### Як брати в код
\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ім'я" name="name" />
<FormField label="Пошта" type="email" error errorText="Введіть коректну пошту." />
<FormField label="Тема" disabled defaultValue="Співпраця" />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
