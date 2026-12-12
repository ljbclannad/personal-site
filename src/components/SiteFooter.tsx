import Link from "next/link";
import { profile } from "@/data/profile";
import {
  PixelExternalIcon,
  PixelMailIcon,
  PixelTerminalMark,
} from "@/components/PixelIcons";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-divider)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-[1060px] px-4 py-9 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--shadow-hard)]">
              <PixelTerminalMark className="h-4 w-4" />
            </span>
            <div>
              <p>
                <span
                  translate="no"
                  className="font-[family-name:var(--font-pixel)] text-sm font-bold text-[var(--ink-primary)]"
                >
                  {profile.brand}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                {profile.location} · Java 后端架构与 AI Agent 工程实践
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {profile.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                >
                  <span translate="no">{link.label}</span>
                  <PixelExternalIcon className="h-3 w-3" />
                </a>
              ))}
              <a
                href="https://fathom.manbangbang.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
              >
                <span translate="no">Fathom</span>
                <PixelExternalIcon className="h-3 w-3" />
              </a>
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-sm text-[var(--ink-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                >
                  <PixelMailIcon className="h-3.5 w-3.5 shrink-0" />
                  <span translate="no">{profile.email}</span>
                </a>
              ) : null}
              <Link
                href="/#case-studies"
                className="font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                工程实践
              </Link>
              <Link
                href="/#notes"
                className="font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                工程笔记
              </Link>
            </div>

            <p className="font-mono text-xs text-[var(--ink-secondary)]">
              © 2026 <span translate="no">{profile.handle}</span> · Built with
              Next.js · Cloudflare Pages
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
