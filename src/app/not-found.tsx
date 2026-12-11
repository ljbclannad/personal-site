import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PixelArrowLeftIcon } from "@/components/PixelIcons";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-start justify-center px-4 py-20 sm:px-8"
      >
        <div className="pixel-card w-full p-8">
          <p className="font-[family-name:var(--font-pixel)] text-sm text-[var(--accent-warm)]">
            ERROR 404
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
            这一页不在当前的索引目录里
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            链接可能已经移动或拼写有误。你可以直接回到主页查看开源项目、工程实践与架构笔记。
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="pixel-btn pixel-btn-primary px-4 py-2 text-sm font-medium"
            >
              <PixelArrowLeftIcon className="h-3.5 w-3.5" />
              <span>返回主页</span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
