import type { Metadata, Viewport } from "next";
import { Noto_Serif_SC, ZCOOL_XiaoWei } from "next/font/google";
import "./globals.css";

const serif = Noto_Serif_SC({
  variable: "--font-serif-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const display = ZCOOL_XiaoWei({
  variable: "--font-display-sc",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "AI 修真录 | 灵力加载互动主页",
  description:
    "一个为 Twitter AI 博主设计的修仙玄幻互动首页，以灵力加载进入新的 AI 世界。",
  openGraph: {
    title: "AI 修真录",
    description: "灵力加载，入境即见新世界。",
    images: [
      {
        url: "/og.png",
        width: 1600,
        height: 900,
        alt: "AI 修真录互动主页预览",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI 修真录",
    description: "灵力加载，入境即见新世界。",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${serif.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
