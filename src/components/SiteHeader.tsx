import Link from "next/link";
import { PixelTerminalMark } from "@/components/PixelIcons";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/#projects", label: "开源项目" },
  { href: "/#case-studies", label: "工程实践" },
  { href: "/#experience", label: "履历" },
  { href: "/#notes", label: "笔记" },
];

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b-2 border-[var(--border-strong)] backdrop-blur-sm"
      style={{ backgroundColor: "var(--bg-header)" }}
    >
      <div className="mx-auto flex max-w-[1060px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
          aria-label="返回乐锦波个人主页"
        >
          <span className="flex h-8 w-8 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--shadow-hard)] transition-transform duration-150 group-hover:-translate-y-0.5">
            <PixelTerminalMark className="h-4 w-4" />
          </span>
          <span className="flex items-baseline gap-2">
            <span
              translate="no"
              className="font-[family-name:var(--font-pixel)] text-sm font-bold tracking-tight sm:text-base"
            >
              LJB.DEV
            </span>
            <span className="hidden font-mono text-xs text-[var(--ink-secondary)] sm:inline">
              乐锦波
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <nav aria-label="主导航" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--bg-surface-muted)] hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>

      {/* Compact mobile section bar */}
      <nav
        aria-label="移动端快速导航"
        className="flex items-center justify-around border-t border-[var(--border-subtle)] px-3 py-1.5 md:hidden"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-2 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
