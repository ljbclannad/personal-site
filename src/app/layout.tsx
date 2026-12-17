import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_SC } from "next/font/google";
import { SITE_URL } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans-sc",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const siteTitle = "LJB.DEV (@ljbclannad) — Java 后端 & AI Agent 产品与工程实践";
const siteDescription =
  "杭州 8 年 Java 后端与 AI Agent 工程师，专注高可靠异步系统、Spring AI / ReAct Agent 编排与评测回归，独立交付 eval-lens 与 Fathom 两款在线 AI 工程工具。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: "%s · LJB.DEV",
  },
  description: siteDescription,
  authors: [{ name: "@ljbclannad", url: "https://github.com/ljbclannad" }],
  creator: "@ljbclannad",
  openGraph: {
    title: siteTitle,
    description:
      "构建高可靠后端系统，与可评测的 AI Agent 产品。独立交付 eval-lens 与 Fathom。",
    url: "/",
    siteName: "LJB.DEV",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "LJB.DEV — Java Backend & AI Agent Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description:
      "构建高可靠后端系统，与可评测的 AI Agent 产品。独立交付 eval-lens 与 Fathom。",
    images: ["/images/og-cover.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("ljb-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (stored !== "light" && prefersDark);
    var root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", isDark ? "#09090B" : "#FAFAFA");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansSC.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#FAFAFA" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 studio-btn studio-btn-primary rounded-full px-4 py-2 text-sm font-medium"
        >
          跳到正文内容
        </a>
        {children}
      </body>
    </html>
  );
}
