import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const diatype = Inter({
  variable: "--font-diatype",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flats for Friends",
  description: "Аренда жилья без комиссии",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${diatype.variable} ${mono.variable}`}>
      <body className="bg-ton-gray-50 text-ton-black min-h-screen">{children}</body>
    </html>
  );
}
