import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    // Змінні шрифтів next/font живуть на <html> у layout, а Storybook його не бачить
    (Story) => (
      <div className={`${fontVariables} bg-canvas font-body text-ink`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
