import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArrowLeftIcon } from "@/components/StudioIcons";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[680px] flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6"
      >
        <div className="bento-card w-full p-8">
          <span className="inline-flex items-center rounded-full border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent-amber)]">
            404
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-3xl">
            这一页不在当前的索引目录里
          </h1>
          <p className="mt-3 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
            链接可能已经移动或拼写有误。你可以直接回到主页查看在线 AI 产品、开源项目与工程架构笔记。
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="studio-btn studio-btn-primary px-4 py-2.5 text-sm font-medium"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>返回主页</span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
