import Link from "next/link";
import { profile } from "@/data/profile";
import { PixelCatCompanion } from "@/components/PixelCatCompanion";
import { PixelExternalIcon } from "@/components/PixelIcons";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t-2 border-[var(--border-strong)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-[1060px] px-4 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <PixelCatCompanion variant="footer" />

          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {profile.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                >
                  <span>{link.label}</span>
                  <PixelExternalIcon className="h-3 w-3" />
                </a>
              ))}
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-sm text-[var(--ink-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 hover:text-[var(--accent-primary)]"
                >
                  {profile.email}
                </a>
              ) : null}
              <Link
                href="/#notes"
                className="font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                工程笔记
              </Link>
            </div>

            <p className="font-mono text-xs text-[var(--ink-secondary)]">
              © 2026{" "}
              <span translate="no">
                {profile.nameEn} ({profile.handle})
              </span>{" "}
              · Hangzhou
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
