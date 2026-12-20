@AGENTS.md

# portfolio-system

Сайт-портфоліо UX/UI-дизайнерки Юлії Самолиги. Спочатку українською.

## Проєкт і стек

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.
- Storybook 11 (`@storybook/nextjs-vite`) з аддонами docs і a11y.
- Команди: `npm run dev`, `npm run build`, `npm run lint`, `npm run storybook` (порт 6006), `npm run build-storybook`.
- Код: `src/app/` (сторінки, `globals.css`, `fonts.ts`), `src/components/` (компоненти й історії), `src/assets/` (картинки), `src/stories/Tokens.mdx` (сторінка токенів).
- Розміри в дизайн-px для макета 1440px. Правда про токени це `@theme` у `src/app/globals.css`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Стандартна палітра Tailwind скинута (`--color-*: initial`). Існують лише ці токени:

| Токен | Значення | Для чого | Приклад |
|---|---|---|---|
| `canvas` | `#fffcfc` | фон сторінки, заповнене поле | `bg-canvas` |
| `surface` | `#fffbef` | картки, порожнє поле | `bg-surface` |
| `line` | `#ffe18c` | лінії карток, hover кнопок, карток і пунктів меню | `border-line`, `hover:bg-line` |
| `accent` | `#ffc71d` | заливка основної кнопки, рамка кнопок і полів | `bg-accent`, `border-accent` |
| `accent-hover` | = `accent` | зарезервований, не використовується | |
| `ink` | `#584200` | основний текст, фокус | `text-ink`, `outline-ink` |
| `ink-muted` | `#715500` | другорядний текст, підказка, вимкнений стан | `text-ink-muted` |
| `danger` | `#c0262d` | помилка поля | `text-danger`, `border-danger` |
| `online` | `#11d642` | індикатор статусу | `bg-online` |

## Типографіка

Шрифти: `font-head` (Cormorant Garamond, резерв Georgia), `font-body` (Open Sans, резерв system-ui). Підключені в `src/app/fonts.ts`, `font-body` уже стоїть на `body`. Трекінг не задається.

Токен `text-*` задає розмір, висоту рядка й жирність. Шрифт додавай окремо: `font-head text-heading`.

| Клас | Шрифт | px / рядок / weight | Де |
|---|---|---|---|
| `text-display` | head | 64 / 1.2 / 700 | головний заголовок |
| `text-lead` | body | 36 / 1.3 / 300 | лід героя |
| `text-heading` | head | 28 / 1.2 / 700 | назва в картці |
| `text-body` | body | 20 / 1.3 / 300 | текст у картці, поле, пояснення |
| `text-caption` | head | 20 / 1.5 / 500 | підпис секції, тип роботи |
| `text-control` | head | 24 / 1.2 / 700 | кнопки, меню, підпис поля |
| `text-status` | body | 24 / 1.5 / 300 | статус доступності |
| `text-logo` | head | 40 / 1.5 / 700 | логотип |

До 560px: `display` 32, `lead` 19.

## Відступи, радіуси й пропорції

- Відступи: 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8: `p-4`, `gap-6`, `px-8`. Окремих токенів відступів немає.
- Токени розкладки сторінки (лише сторінки й герой, не компоненти): `section` (56, `py-section`), `page` (104, `px-page`, `gap-page`), `page-end` (92, `pb-page-end`), `page-top` (44, `pt-page-top`), `page-end-mobile` (48, `pb-page-end-mobile`), `hero-stack` (28, `gap-hero-stack`), `actions` (72, `gap-actions`), `portrait` (408) і утиліта `grid-cols-hero`, `hero` (`min-h-hero`), `optical` (`-mt-optical`). Для картки кроку є `card-end` (56, `pb-card-end`).
- Брейкпоінти: `tablet:` (від 561px), `desktop:` (від 861px), `wide:` (від 1201px). Не пиши `min-[861px]:`.
- Радіуси: `rounded-control` (кнопки, поля) і `rounded-card` (картки, фото), обидва 0. Індикатор статусу: `rounded-full`. Стандартні `rounded-lg` тощо не працюють.
- Пропорції: `aspect-portrait` (265/320, фото героя), `aspect-cover` (4/3, обкладинка роботи).
- Мобільна адаптація (≤860px): padding сторінки 24 / 24 / 48, проміжок героя 28, проміжок кнопок 16.

## Компоненти

Лежать у `src/components/`, кожен має `.stories.tsx`. Імпорт: `@/components/Button`.

- `Button`: `variant` `primary` | `secondary`, `size` `md` | `lg`, `disabled`, `disabledReason`. Стани default, hover (`bg-line`), focus (контур `ink`), disabled (`aria-disabled`, лишається у фокусі, клік нічого не робить; `disabledReason` показується під кнопкою й зв'язаний через `aria-describedby`).
- `FormField`: поле з `label` над ним, `error`, `errorText`, `disabled`. Стани default, hover, focus, заповнене, помилка (межа `danger`, іконка й текст під полем), disabled.
- `Navigation`: `items` (`label`, `href`, `disabled`, `disabledReason`), `active`, `label`. Від 861px (`desktop:`) пункти в ряд, нижче меню в кнопці, закривається Escape й кліком поза меню. Активний пункт має `aria-current="page"` і нижню лінію `ink`.
- `WorkCard`: `cover` (імпорт з assets), `coverAlt`, `kind` `team` | `solo`, `title`, `description`, `href`, `disabled`, `disabledReason`. Уся картка є посиланням. Стани default, hover, focus, disabled (`aria-disabled`, лишається у фокусі, клік нічого не робить, пояснення в картці).
- `ProcessCard`: `title`, `description`. Лише текст, без посилання.
- `SectionCaption`: `number`, `title`. Виводить «[ 01 ] Назва».
- `Status`: `children`. Індикатор `bg-online` і текст.
- `src/app/HeroActions.tsx`: кнопки героя («Написати», «Дивитись кейси»), ведуть якорями `#contacts` і `#cases`.

Картки: лінії `line` лише зверху й знизу (`border-y-2`), без рамки навколо. Кнопки: рамка 2px `accent`.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беремо лише з токенів `@theme`.
- Не використовуй класи, яких немає в `@theme`: `text-white`, `bg-black`, `text-sm`, `bg-blue-600`, `rounded-lg`.
- Відступи в компонентах лише з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8). Токени розкладки сторінки (`py-section`) лише на сторінках.
- Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#...]`.
- Нові кольори не додавати.
- Спочатку шукай готовий компонент у `src/components/`, нові створюй лише коли потрібного немає.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled. Поле форми ще й помилку.
- Вимкнену кнопку роби через `aria-disabled` (проп `disabled` у `Button`) з поясненням у `disabledReason`, а не через атрибут `disabled`.
- Картинки лежать у `src/assets/`, імпортуються в код (`import cover from "@/assets/..."`), назви латиницею.
- Після змін у компонентах оновлюй його історію й документацію в Storybook (скіл `storybook`). Після змін токенів оновлюй `src/stories/Tokens.mdx`.
- Рамка кнопки «Дивитись кейси» має колір `accent` (контраст 1,53:1). Це свідоме рішення власниці. Для полів форм діє правило `ink-muted`.
- Герой: верх літер заголовка збігається з верхом фото, низ кнопок з низом фото.

## Посилання

- План сайту: [docs/site-plan.html](docs/site-plan.html)
- Storybook: `npm run storybook` (http://localhost:6006). Історії `Components/*`, налаштування в `.storybook/`, токени в `src/stories/Tokens.mdx`.
