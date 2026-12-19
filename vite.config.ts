import { defineConfig } from "vite";

// Лише для Storybook (Next.js цей файл не використовує).
// Збірка Storybook лежить у public/storybook, тому саму public у неї не копіюємо.
export default defineConfig({
  publicDir: false,
});
