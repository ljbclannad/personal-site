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

export interface SystemSpecRow {
  key: string;
  value: string;
}

export interface Profile {
  nameZh: string;
  nameEn: string;
  handle: string;
  location: string;
  tagline: string;
  yearsOfExperience: number;
  bio: string;
  /**
   * 隐私默认留空；如需在页面公开邮箱，取消注释或填写后页面将自动展示联系入口。
   * 例如：email: "hello@example.com",
   */
  email?: string;
  avatar: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  focusAreas: Array<{
    label: string;
    detail: string;
  }>;
  systemSpecs: SystemSpecRow[];
  links: SocialLink[];
}

export const profile: Profile = {
  nameZh: "乐锦波",
  nameEn: "LeJinBo",
  handle: "@ljbclannad",
  location: "杭州",
  tagline: "杭州 · 8 年 Java 后端 & AI Agent 应用开发工程师",
  yearsOfExperience: 8,
  bio: "深耕 Java 后端架构、高可靠异步系统与 Spring AI / ReAct Agent 工程落地；长期聚焦医疗与企业级核心链路，关注事务一致性、权限治理、数据库迁移核查与可观测回归评测。",
  // email: "",
  avatar: {
    src: "/images/avatar-pixel.jpg",
    alt: "乐锦波（LeJinBo）的像素风头像，佩戴眼镜、身穿深绿色毛衣",
    width: 1024,
    height: 1024,
  },
  focusAreas: [
    {
      label: "后端架构",
      detail: "Outbox 异步治理 / 幂等补偿 / 多端动态权限",
    },
    {
      label: "AI Agent",
      detail: "Spring AI / ReAct 编排 / HITL 恢复 / Eval",
    },
    {
      label: "数据与迁移",
      detail: "MySQL ↔ 崖山核查 / 慢 SQL 治理 / Redis 快照",
    },
  ],
  systemSpecs: [
    { key: "CORE", value: "Java · Spring Boot 3 / Cloud" },
    { key: "ASYNC", value: "Outbox 状态机 · 幂等与补偿" },
    { key: "AGENT", value: "Spring AI · ReAct · HITL · Eval" },
    { key: "DATA", value: "MySQL ↔ 崖山 · Redis · RabbitMQ" },
    { key: "BASE", value: "杭州 · 8 Years Backend Engineering" },
  ],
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
