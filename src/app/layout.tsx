import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Юлія Самолига — UI/UX-дизайнерка",
  description:
    "Портфоліо Junior UI/UX Designer: SaaS / B2B та e-commerce продукти.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
