import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_SC } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jet-brains-mono",
  subsets: ["latin"],
  display: "swap",
});

// Variable font: supports wght (100-900) and opsz axes
// Maps to --font-misans so existing code doesn't need changes
const notoSansSC = Noto_Sans_SC({
  variable: "--font-misans",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["wght"],
});

export const metadata: Metadata = {
  title: "AZ STUDIO — AI 创作者资源平台",
  description:
    "把想法变成工具，把创意变成现实。探索 AI、设计与技术的交汇，打造实用的工具与创意体验。",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${inter.variable} ${jetbrainsMono.variable} ${notoSansSC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
