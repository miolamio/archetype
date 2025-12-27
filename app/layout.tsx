import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({ 
  weight: ['300', '400', '500', '700'],
  subsets: ["latin", "cyrillic"] 
});

export const metadata: Metadata = {
  title: "Тест на Определение Карьерного Пути",
  description: "Определите свой архетип карьеры в агентной автоматизации",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
