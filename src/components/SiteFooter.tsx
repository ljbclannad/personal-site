import { profile } from "@/data/profile";
import {
  ArrowUpRightIcon,
  BrandMark,
  MailIcon,
} from "@/components/StudioIcons";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border-divider)] bg-[var(--bg-surface)]/80">
      <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-sm font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                <span translate="no">
                  LJB<span className="text-[var(--accent-blue)]">.</span>DEV
                </span>
                <span
                  translate="no"
                  className="ml-2 font-mono text-xs font-normal text-[var(--ink-muted)]"
                >
                  {profile.handle}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                {profile.location} · Java 后端系统与可评测 AI Agent 工程实践
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
              <a
                href="https://eval.manbangbang.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-blue)]"
              >
                <span translate="no">eval-lens</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
              <a
                href="https://radar.manbangbang.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-emerald)]"
              >
                <span translate="no">Fathom</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
              <a
                href="https://github.com/ljbclannad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-blue)]"
              >
                <span translate="no">GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                <MailIcon className="h-3.5 w-3.5 shrink-0" />
                <span translate="no">{profile.email}</span>
              </a>
            </div>

            <p className="font-mono text-xs text-[var(--ink-muted)]">
              © 2026 <span translate="no">{profile.handle}</span> · Built with{" "}
              <span translate="no">Next.js</span> ·{" "}
              <span translate="no">Cloudflare Workers</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
