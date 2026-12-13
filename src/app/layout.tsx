import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Юлія Самолига — UI/UX-дизайнерка",
  description:
    "Портфоліо Junior UI/UX Designer: SaaS / B2B та e-commerce продукти.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
