import { Cormorant_Garamond, Open_Sans } from "next/font/google";

// Шрифти підключаються тут, щоб їх бачили і layout, і Storybook.
export const fontHead = Cormorant_Garamond({
  variable: "--font-head-src",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const fontBody = Open_Sans({
  variable: "--font-body-src",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const fontVariables = `${fontHead.variable} ${fontBody.variable}`;
