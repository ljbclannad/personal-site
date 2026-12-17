# personal-site

LJB.DEV（`@ljbclannad`）的个人工程主页 — 采用现代 **Modern Bento Studio UI** 设计语言，支持浅色 / 深色双主题无缝切换，集中展示在线 AI 工程产品（**eval-lens** 与 **Fathom**）、后端开源工具、代表性系统架构与工程笔记。基于 Next.js App Router + Tailwind CSS 构建，静态导出并直接部署至 Cloudflare Workers（Static Assets）或 Cloudflare Pages。

## 核心展示内容

- **在线 AI 工程产品**：
  - **eval-lens**（[eval.manbangbang.com](https://eval.manbangbang.com/)）：Local-First Agent & Prompt 评测回归看板，支持多版本对比、四象限回归 Diff 与 `toolCalls` 轨迹对照
  - **Fathom**（[radar.manbangbang.com](https://radar.manbangbang.com/)）：AI 开发者信号与高密度 RSS 雷达工作台，54/54 顶级技术源全绿运行，内置 `SKILL.md` 确定性安全审计与 AI 简报
- **开源项目与工程工具**：`action-guard`、`sql-verify`、`governance-suite`、`project-atlas` 及独立小作品 `CatNeighbor`
- **代表性工程实践与架构笔记**：医生助手 ReAct Agent、多端动态角色权限体系、高可靠 Outbox 异步与医疗数据链路

## 技术栈与结构

- **框架**：Next.js（App Router, TypeScript, `output: "export"`）
- **样式与字体**：Tailwind CSS v4 + CSS 变量双主题系统（内置 `<head>` 防闪烁脚本），正文与标题采用 `Inter` + `Noto Sans SC`，代码、指标与日期采用 `JetBrains Mono`（`tabular-nums`）
- **内容与数据分层**：
  - `src/data/profile.ts`：开发者标识、工程快照指标与公开联系邮箱（严格不公开真实姓名与手机号）
  - `src/data/projects.ts`：在线 AI 产品（`eval-lens`、`Fathom`）与公开开源项目列表（支持类别筛选与 URL 参数同步）
  - `src/data/experience.ts`：代表性工程实践、技术栈矩阵、工作经历与教育背景
  - `src/data/notes.ts`：工程架构笔记（通过 `generateStaticParams` 静态导出为 `/notes/[slug]/`）

## 本地开发

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 预览页面。

## 代码校验与静态构建

```bash
npm run typecheck
npm run lint
npm run build
```

构建完成后会在根目录生成纯静态产物目录 `out/`，可通过任意静态服务器本地预览：

```bash
npx serve out
```

## 静态素材

| 文件路径 | 用途 | 建议尺寸 / 格式 |
| --- | --- | --- |
| `public/images/og-cover.jpg` | Open Graph / Twitter 社交分享封面图 | 1200×630（1.91:1 JPG/PNG） |

> 隐私提示：仓库与站点仅保留 `@ljbclannad` 开发者标识与联系邮箱（`ljbclannad@gmail.com`），不公开真实姓名与手机号。

## Cloudflare 部署配置

本项目在 `next.config.ts` 中启用了 `output: "export"` 与 `images: { unoptimized: true }`，构建产物为纯静态目录 `out/`，支持直接部署到 **Cloudflare Workers（Static Assets）** 或 **Cloudflare Pages**。

### Cloudflare Workers（Static Assets）

仓库根目录已提供 `wrangler.jsonc`（指向 `./out` 静态资源目录并启用 `404-page` 与 `auto-trailing-slash`）。在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Workers** → **Import a repository** 中关联本仓库并按以下参数配置：

- **Build command**：`npm run build`
- **Deploy command**：`npx wrangler deploy`
- **Node.js version**：建议环境变量设置 `NODE_VERSION=22`（或 `20`+）

> **注意**：不要使用 `npx opennextjs-cloudflare build`。本项目采用 Next.js 静态导出（`out/`），直接通过 Cloudflare Workers Static Assets 托管静态产物，无需 OpenNext 服务端适配。

### Cloudflare Pages

在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 中关联本仓库，并按以下参数配置：

- **Framework preset**：`Next.js (Static HTML Export)`（或选择 `None` 手动填写以下两项）
- **Build command**：`npm run build`
- **Build output directory**：`out`
- **Node.js version**：建议环境变量设置 `NODE_VERSION=22`（或 `20`+）
