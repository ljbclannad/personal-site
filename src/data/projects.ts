export type ProjectCategory = "all" | "backend-ai" | "indie-tools";

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, "all">;
  language: string;
  accentColor: "green" | "amber";
  badge: string;
  stars?: number;
  summary: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
}

export const projectCategories: Array<{
  id: ProjectCategory;
  label: string;
}> = [
  { id: "all", label: "全部" },
  { id: "backend-ai", label: "后端 & AI" },
  { id: "indie-tools", label: "独立作品 & 工具" },
];

export const projects: ProjectItem[] = [
  {
    id: "action-guard",
    name: "action-guard",
    category: "backend-ai",
    language: "Java",
    accentColor: "green",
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
        label: "查看仓库",
        href: "https://github.com/ljbclannad/action-guard",
        primary: true,
      },
    ],
    featured: true,
  },
  {
    id: "sql-verify",
    name: "sql-verify",
    category: "backend-ai",
    language: "Java",
    accentColor: "green",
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
        label: "查看仓库",
        href: "https://github.com/ljbclannad/sql-verify",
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
    accentColor: "amber",
    badge: "macOS 原生",
    summary:
      "住在 macOS 菜单栏里的手绘小猫原生应用，支持 Apple Silicon，提供独立官网与测试版分发。",
    highlights: [
      "轻量常驻菜单栏，以克制的陪伴动效点缀写代码间隙",
      "独立完成应用开发、官网上线与发布包分发链路",
    ],
    tags: ["Swift", "macOS", "Apple Silicon", "独立开发"],
    links: [
      {
        label: "访问官网",
        href: "https://cat.manbangbang.com",
        primary: true,
      },
      {
        label: "发布仓库",
        href: "https://github.com/ljbclannad/CatNeighbor-Releases",
      },
    ],
    featured: true,
  },
  {
    id: "governance-suite",
    name: "governance-suite",
    category: "backend-ai",
    language: "Java",
    accentColor: "green",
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
        label: "查看仓库",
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
        label: "查看仓库",
        href: "https://github.com/ljbclannad/project-atlas",
        primary: true,
      },
    ],
  },
];
