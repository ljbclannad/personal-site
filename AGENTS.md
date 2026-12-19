# AGENTS.md — personal-site

`ljbclannad/personal-site`（线上域名 `manbangbang.com`）是 `LJB.DEV`（`@ljbclannad`）的个人工程主站。本文件记录仓库的硬性边界、架构约束与协作规范，供 AI Agent 执行任务时直接遵循。

## 1. 项目定位与技术栈

- **定位**：展现「8 年 Java 后端 & AI Agent 工程师」的专业工程形象，集中呈现线上 AI 产品、后端开源工具、代表性工程实践、技术栈与工程笔记。
- **技术栈**：Next.js 15（App Router + TypeScript）+ React 19 + Tailwind CSS v4。
- **纯静态导出约束**（见 `next.config.ts`）：启用 `output: "export"`、`trailingSlash: true` 与 `images: { unoptimized: true }`，构建产物为纯静态目录 `out/`。
  - 仅使用静态兼容能力；不引入依赖 Node 运行时的 API Routes、SSR 或 Middleware。
  - 动态路由必须实现 `generateStaticParams`（如 `src/app/notes/[slug]/page.tsx`）；元数据路由（`src/app/robots.ts`、`src/app/sitemap.ts`）必须保留 `export const dynamic = "force-static"`。
  - 站内链接与静态路径遵循末尾斜杠约定（如 `/notes/${slug}/`）。

## 2. 仓库结构与数据分层

修改文案、项目或笔记时，优先编辑 `src/data/*.ts`，保持内容数据与展示组件解耦：

- `src/data/profile.ts`：开发者标识、定位文案、工程快照指标、公开联系邮箱与 `SITE_URL`（统一驱动 `metadataBase`、`robots.ts`、`sitemap.ts`，绑定 `manbangbang.com` 时可通过 `NEXT_PUBLIC_SITE_URL` 覆盖）。
- `src/data/projects.ts`：在线 AI 产品 `liveProducts`（`eval-lens`、`Fathom`）与开源/工具列表 `projects`（支持 URL `?category=` 筛选；弱化项通过 `sideProject: true` 归入 `SideProjectFootnote`）。
- `src/data/experience.ts`：代表性工程实践 `caseStudies`（`id` 与 `ArchitectureDiagrams.tsx` 架构图对应）与技术栈矩阵 `skillGroups`。
- `src/data/notes.ts`：工程架构笔记数据源，经 `generateStaticParams` 静态导出为 `/notes/[slug]/`。
- `src/app/`：`layout.tsx`（Google 字体、Metadata、`<head>` 防闪烁主题脚本）、`globals.css`（双主题 CSS 变量、Bento 与 `--diagram-*` 样式）、`page.tsx`、`notes/[slug]/page.tsx`、`not-found.tsx`、`robots.ts`、`sitemap.ts`。
- `src/components/`：`LiveProductsSection.tsx`、`ProjectsSection.tsx`、`ArchitectureDiagrams.tsx`、`SiteHeader.tsx`、`SiteFooter.tsx`、`ThemeToggle.tsx`、`CopyEmailButton.tsx`、`StudioIcons.tsx`。
- `public/images/og-cover.jpg`：Open Graph / Twitter 封面图（1200×630）。
- `wrangler.jsonc`：Cloudflare Workers Static Assets 部署配置（`assets.directory: "./out"`、`not_found_handling: "404-page"`、`html_handling: "auto-trailing-slash"`）。

> **结构联动提醒**：`SiteHeader.tsx` 的吸顶导航与滚动高亮依赖首页锚点 ID（`#products`、`#projects`、`#case-studies`、`#notes`，分区配 `scroll-mt-24`）；增删或重命名首页板块时须同步更新导航配置。

## 3. 常用命令与 Cloudflare 部署

- **本地开发**：`npm run dev`（`next dev --turbopack`，默认 `http://localhost:3000`）
- **静态校验与构建**：
  ```bash
  npm run typecheck   # tsc --noEmit
  npm run lint        # next lint
  npm run build       # next build -> 生成 out/
  ```
- **本地预览静态产物**：`npx serve out`
- **部署路线**：坚持 Cloudflare **免费免绑信用卡**路线，通过 **Cloudflare Workers Static Assets + `wrangler.jsonc`** 托管 `out/`（构建命令 `npm run build`，部署命令 `npx wrangler deploy`，Node 20+ / 推荐 `NODE_VERSION=22`）。
- **部署禁止项**：严禁使用 `npx opennextjs-cloudflare build`，严禁引入需要绑卡或付费的云服务依赖。

## 4. 隐私与内容边界红线（必须严格执行）

以下为硬性红线，涉及页面文案、组件、数据文件、Metadata、注释及 README 时均须满足：

- **身份与联系方式**：
  - 统一使用 `@ljbclannad` 与 `LJB.DEV` 标识；公开联系邮箱仅使用 `ljbclannad@gmail.com`。
  - **严禁展示真实姓名**，**手机号始终不公开**。
- **履历边界**：
  - 聚焦在线 AI 产品（`eval-lens`、`Fathom`）、开源工具、代表性工程实践、技术栈与工程笔记。
  - **不展示「工作经历」（具体公司名称/任职履历）与「教育背景」**。
- **在线 AI 产品外链与口径**：
  - `eval-lens`（`https://eval.manbangbang.com/`）与 `Fathom`（`https://radar.manbangbang.com/`）**仅展示在线访问链接，不放置 GitHub 仓库按钮或源码链接**。
  - 涉及 `Fathom` 的所有介绍与宣传**不提及「开源」**。
- **专业定位与项目权重**：
  - 首页与全站叙事持续强化「8 年 Java 后端 & AI Agent 工程师」的专业工程气质。
  - 业余小项目（如 `CatNeighbor` / 「隔壁有只猫」）通过 `sideProject: true` 弱化放在开源项目区末尾（`SideProjectFootnote`），不单独突出。

## 5. 视觉与 UI 规范

- **设计语言**：现代 Bento 工作室风格（Modern Bento Studio UI，与 `eval.manbangbang.com` 同源，非像素风）。复用 `src/app/globals.css` 中 `.bento-card`、`.bento-card-interactive`、`.bento-inset`、`.studio-btn`、`.studio-pill` 等原子类，并尊重 `prefers-reduced-motion`。
- **浅 / 深色双主题**：
  - 颜色必须通过 `src/app/globals.css` 的 `:root` / `.dark` CSS 变量驱动，避免写死单主题硬编码色值。
  - 主题持久化键为 `ljb-theme`，改动主题逻辑时同步检查 `src/app/layout.tsx` 的防闪烁脚本与 `src/components/ThemeToggle.tsx`。
- **字体体系**：
  - 标题与正文：`Inter` + `Noto Sans SC`（思源黑体）。
  - 代码、指标、版本号与日期：`JetBrains Mono`（数值搭配 `tabular-nums`，代码与技术品牌词加 `translate="no"`）。
- **背景与装饰元素**：保持理性工程师风格，仅使用细网格线（`--grid-line`）、克制的环境光晕、代码元素与简洁数学几何/架构示意图，不使用山水、云月等风景插画。

## 6. 开发协作与交付验收

- **复杂 UI 重构流程**：先列出分步 TODO 列表并按步推进，避免一次性大面积无序改写。
- **代码与提交约定**：
  - 变更尽量聚焦在任务相关文件，保持 `git diff` 干净，不提交 `out/`、`.next/` 等构建产物。
  - 路径别名使用 `@/*`（指向 `src/*`，见 `tsconfig.json`）。
- **交付前必须全部满足以下验收项**：
  1. 顺序执行 `npm run typecheck && npm run lint && npm run build` 且全部零报错退出，确认 `out/` 静态导出成功。
  2. 对改动范围执行隐私与内容红线自检：无真实姓名/手机号、无公司工作经历/教育背景、`eval-lens` 与 `Fathom` 无 GitHub 按钮且不提 Fathom 开源。
  3. 核查页面基本渲染与链接正确性：浅/深色双主题可读性正常、移动端无溢出、站内锚点与 `/notes/[slug]/` 路由有效、外链携带 `target="_blank" rel="noopener noreferrer"`。
