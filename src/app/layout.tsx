import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Silkscreen } from "next/font/google";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-silkscreen",
});

export const metadata: Metadata = {
  title: {
    default: "乐锦波 LeJinBo — Java 后端 & AI Agent 工程笔记与作品",
    template: "%s · 乐锦波 LeJinBo",
  },
  description:
    "杭州 8 年 Java 后端与 AI Agent 应用开发工程师，专注 Java 后端架构、Outbox 高可靠异步系统、Spring AI / ReAct Agent 编排与数据库迁移核查。",
  authors: [{ name: "乐锦波 (LeJinBo)", url: "https://github.com/ljbclannad" }],
  openGraph: {
    title: "乐锦波 LeJinBo — Java 后端 & AI Agent 工程笔记与作品",
    description:
      "深耕 Java 后端架构、高可靠异步系统与 Spring AI / ReAct Agent 工程落地。",
    type: "website",
    locale: "zh_CN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F3EB" },
    { media: "(prefers-color-scheme: dark)", color: "#10141C" },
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
      meta.setAttribute("content", isDark ? "#10141C" : "#F6F3EB");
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
      className={`${jetBrainsMono.variable} ${silkscreen.variable}`}
    >
      <head>
        <meta name="theme-color" content="#F6F3EB" />
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/lxgwwenkaiscreen.css"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 pixel-btn pixel-btn-primary px-3 py-2 text-sm font-medium"
        >
          跳到正文内容
        </a>
        {children}
      </body>
    </html>
  );
}
