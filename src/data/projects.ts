export type ProjectCategory = "all" | "backend-ai" | "indie-tools";

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface LiveProductItem {
  id: "eval-lens" | "fathom";
  name: string;
  subtitle: string;
  accent: "blue" | "emerald";
  liveHost: string;
  liveUrl: string;
  ctaLabel: string;
  techTag: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, "all">;
  language: string;
  accentColor: "blue" | "emerald" | "amber" | "muted";
  badge: string;
  stars?: number;
  summary: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
  sideProject?: boolean;
}

export const liveProducts: LiveProductItem[] = [
  {
    id: "eval-lens",
    name: "eval-lens",
    subtitle: "Agent & Prompt Eval 评测看板",
    accent: "blue",
    liveHost: "eval.manbangbang.com",
    liveUrl: "https://eval.manbangbang.com/",
    ctaLabel: "在线体验",
    techTag: "Local-First · IndexedDB · 零后端",
    summary:
      "轻量级纯本地运行的 Agent / Prompt 评测与回归对比工作台，解决改 Prompt 或换模型后“到底涨了还是跌了、是否悄悄引入绿→红退化”的核心工程痛点。",
    highlights: [
      "多版本同屏对比（KPI 卡 / 能力雷达图 / 质量-成本帕累托散点图），支持确定性断言 + AI 裁判混合评分",
      "四象限回归 Diff（绿→红 退化优先）、字符级差异高亮与 Agent toolCalls 轨迹参数对照",
      "支持 CSV / JSON / Promptfoo 导入与增量追加版本，内置与 Fathom 联动的 20×3 评测集与 2x Retina 结论长图导出",
    ],
    tags: [
      "Agent Eval",
      "ToolCalls Diff",
      "Promptfoo",
      "IndexedDB",
      "TypeScript",
    ],
  },
  {
    id: "fathom",
    name: "Fathom",
    subtitle: "AI 开发者信号与 RSS 雷达",
    accent: "emerald",
    liveHost: "radar.manbangbang.com",
    liveUrl: "https://radar.manbangbang.com/",
    ctaLabel: "在线访问",
    techTag: "Java 21 · Spring Boot 3.4 · Cloudflare Workers",
    summary:
      "面向 AI 与软件工程师的技术情报与高密度 RSS 阅读工作台，结合确定性安全审计与结构化 AI 洞察，54/54 顶级技术博客与发布源全绿稳定运行。",
    highlights: [
      "54/54 顶级 AI/技术源全绿聚合，支持博客地址自动探测 RSS/Atom、OPML 2.0 导入导出、键盘快捷键分拣与可安装 PWA",
      "内置防 Prompt 注入的 SKILL.md 确定性安全扫描引擎、文章 AI 问答与每日简报（飞书 / Slack / Discord / Webhook 推送）",
      "Java 21 虚拟线程 + Spring Boot 3.4 + PostgreSQL 16（pgvector）+ Cloudflare Workers 混合云架构，支持公开只读 + GitHub OAuth 收藏",
    ],
    tags: [
      "Java 21 VT",
      "Spring Boot 3.4",
      "pgvector",
      "SKILL.md Audit",
      "PWA",
    ],
  },
];

export const projectCategories: Array<{
  id: ProjectCategory;
  label: string;
}> = [
  { id: "all", label: "全部" },
  { id: "backend-ai", label: "后端 & AI" },
  { id: "indie-tools", label: "效率工具" },
];

export const projects: ProjectItem[] = [
  {
    id: "action-guard",
    name: "action-guard",
    category: "backend-ai",
    language: "Java",
    accentColor: "emerald",
    badge: "Spring Boot 3",
    stars: 1,
    summary:
      "面向 Spring Boot 3 的 Outbox 异步 Action 编排与治理框架，聚焦主交易提交后的可靠发布、串行执行、重试补偿与人工治理。",
    highlights: [
      "主业务事务与异步意图同库落盘，避免双写不一致",
      "支持状态机抢占、退避重试、幂等防重与人工介入面板",
    ],
    tags: ["Java", "Spring Boot 3", "Outbox", "异步编排"],
    links: [
      {
        label: "GitHub 仓库",
        href: "https://github.com/ljbclannad/action-guard",
        primary: true,
      },
    ],
  },
  {
    id: "sql-verify",
    name: "sql-verify",
    category: "backend-ai",
    language: "Java",
    accentColor: "blue",
    badge: "MySQL ↔ 崖山",
    summary:
      "数据库迁移 SQL 核查工具，支持从 MyBatis / MyBatis-Plus 提取 SQL、参数采样生成与双库执行差异报告。",
    highlights: [
      "自动解析 Mapper XML 与注解 SQL，补齐真实分布的测试参数",
      "双库并行回放并输出语法兼容、耗时与结果集差异报告",
    ],
    tags: ["Java", "MyBatis", "MySQL", "崖山数据库"],
    links: [
      {
        label: "GitHub 仓库",
        href: "https://github.com/ljbclannad/sql-verify",
        primary: true,
      },
    ],
  },
  {
    id: "governance-suite",
    name: "governance-suite",
    category: "backend-ai",
    language: "Java",
    accentColor: "blue",
    badge: "微服务 & AI Agent",
    summary:
      "微服务治理与医疗 AI Agent 学习实验平台，涵盖分布式系统治理与 AI 服务体系。",
    highlights: [
      "串联服务发现、限流熔断与多模型调用的端到端工程骨架",
      "用于验证医疗场景下 Agent 工具调用、上下文记忆与降级路径",
    ],
    tags: ["Java", "微服务治理", "Spring AI", "AI Agent"],
    links: [
      {
        label: "GitHub 仓库",
        href: "https://github.com/ljbclannad/governance-suite",
        primary: true,
      },
    ],
  },
  {
    id: "project-atlas",
    name: "project-atlas",
    category: "indie-tools",
    language: "Node.js",
    accentColor: "amber",
    badge: "Zero-Dep",
    summary:
      "零第三方运行依赖的本机项目地图，自动扫描目录 README、Git 分支与近期提交并生成下一步建议。",
    highlights: [
      "纯原生 Node.js 实现，开箱即用、无额外依赖负担",
      "跨多仓工作区快速回溯分支状态与待办脉络",
    ],
    tags: ["Node.js", "CLI", "Zero-Dep", "效率工具"],
    links: [
      {
        label: "GitHub 仓库",
        href: "https://github.com/ljbclannad/project-atlas",
        primary: true,
      },
    ],
  },
  {
    id: "catneighbor",
    name: "CatNeighbor",
    subtitle: "隔壁有只猫",
    category: "indie-tools",
    language: "Swift",
    accentColor: "muted",
    badge: "业余独立小作品",
    summary:
      "业余尝试的 macOS 菜单栏轻量原生小应用，支持 Apple Silicon，提供独立小站与测试版分发。",
    highlights: [],
    tags: ["Swift", "macOS"],
    links: [
      {
        label: "官网",
        href: "https://cat.manbangbang.com",
      },
      {
        label: "发布仓库",
        href: "https://github.com/ljbclannad/CatNeighbor-Releases",
      },
    ],
    sideProject: true,
  },
];
