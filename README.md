# personal-site

LJB.DEV（`@ljbclannad`）的个人网站 — 极简白底工程蓝图 × 克制轻像素视觉，支持浅色极简 / 深色工作台无缝切换，基于 Next.js App Router + Tailwind CSS 构建，支持静态导出并直接部署到 Cloudflare Workers（Static Assets）或 Cloudflare Pages。

## 技术栈与结构

- **框架**：Next.js（App Router, TypeScript, `output: "export"`）
- **样式与字体**：Tailwind CSS v4 + CSS 变量主题系统（内置 `<head>` 防闪烁脚本），中文正文与标题采用霞鹜文楷屏幕版（`LXGW WenKai Screen`），代码与元数据采用 `JetBrains Mono`，微标点缀采用 `Silkscreen`
- **内容与数据分层**：
  - `src/data/profile.ts`：开发者标识、工程简介、公开联系邮箱（不公开真实姓名与手机号）与像素资源路径
  - `src/data/projects.ts`：开源项目与独立作品列表（支持类别筛选与 URL 参数同步）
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

## 替换图像与蓝图视觉素材

Hero 与笔记页顶部的几何工程蓝图背景由纯矢量 SVG + CSS 变量驱动（见 `src/components/AtmosphereDecor.tsx`，自动适配浅色/深色主题与 Retina 屏幕）。其余静态图像统一放在 `public/images/` 目录，直接覆盖同名文件即可生效：

| 文件路径 | 用途 | 建议比例 / 格式 |
| --- | --- | --- |
| `public/images/avatar-pixel.png` | Hero 个人像素头像框（透明背景 PNG） | 1:1（如 1024×1024 PNG） |
| `public/images/og-cover.jpg` | Open Graph / Twitter 社交分享封面图 | 1200×630（1.91:1 JPG/PNG） |

> 隐私提示：`src/data/profile.ts` 仅保留 `@ljbclannad` 开发者标识与联系邮箱（`ljbclannad@gmail.com`），不公开真实姓名与手机号。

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
