/**
 * 站点规范域名（统一驱动 metadataBase、Open Graph、robots.txt 与 sitemap.xml）。
 * 绑定自定义域名后，只需设置环境变量 NEXT_PUBLIC_SITE_URL 或更新下方默认地址即可全局同步。
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://personal-site.ljbclannad.workers.dev"
).replace(/\/+$/, "");

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface SnapshotMetric {
  id: string;
  value: string;
  label: string;
  accent?: "neutral" | "blue" | "emerald";
}

export interface Profile {
  brand: string;
  handle: string;
  statusLine: string;
  headline: string;
  location: string;
  yearsOfExperience: number;
  bio: string;
  /**
   * 公开联系邮箱（严格不包含真实姓名、手机号等个人敏感信息）。
   */
  email: string;
  metrics: SnapshotMetric[];
  coreStackPills: string[];
  links: SocialLink[];
}

export const profile: Profile = {
  brand: "LJB.DEV",
  handle: "@ljbclannad",
  statusLine: "杭州 · 8 年 Java 后端 & AI Agent 工程师",
  headline: "构建高可靠后端系统，与可评测的 AI Agent 产品",
  location: "杭州",
  yearsOfExperience: 8,
  bio: "深耕 Java 后端架构、高可靠异步系统与 Spring AI / ReAct Agent 工程落地；近期围绕开发者信息流与大模型迭代回归，独立交付了 eval-lens 与 Fathom 两款在线 AI 工具。",
  email: "ljbclannad@gmail.com",
  metrics: [
    {
      id: "years",
      value: "8+ 年",
      label: "后端与分布式架构",
      accent: "neutral",
    },
    {
      id: "products",
      value: "2 款",
      label: "线上 AI 工程产品",
      accent: "neutral",
    },
    {
      id: "fathom",
      value: "54 / 54",
      label: "Fathom 源全绿运行",
      accent: "emerald",
    },
    {
      id: "eval",
      value: "20 × 3",
      label: "Eval 回归基准集",
      accent: "blue",
    },
  ],
  coreStackPills: ["Java 21", "Spring Boot 3", "Spring AI", "pgvector"],
  links: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/ljbclannad",
      href: "https://github.com/ljbclannad",
      external: true,
    },
  ],
};
