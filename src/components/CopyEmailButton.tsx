"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon, MailIcon } from "@/components/StudioIcons";

interface CopyEmailControlProps {
  email: string;
}

export function CopyEmailControl({ email }: CopyEmailControlProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
    } catch {
      // Fallback: open mail client if clipboard API is unavailable.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="inline-flex max-w-full items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 transition-[border-color] duration-150 hover:border-[var(--border-hover)]">
      <a
        href={`mailto:${email}`}
        aria-label={`发送邮件至 ${email}`}
        className="inline-flex min-w-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-blue)] sm:text-[13px]"
      >
        <MailIcon className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
        <span translate="no" className="truncate">
          {email}
        </span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "已复制邮箱地址" : `复制邮箱 ${email}`}
        className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-[var(--bg-surface-subtle)] px-2.5 text-[11px] font-medium text-[var(--ink-secondary)] transition-[background-color,color] duration-150 hover:text-[var(--ink-primary)] cursor-pointer"
      >
        {copied ? (
          <>
            <CheckIcon className="h-3 w-3 text-[var(--accent-emerald)]" />
            <span className="text-[var(--accent-emerald)]">已复制</span>
          </>
        ) : (
          <>
            <CopyIcon className="h-3 w-3" />
            <span className="hidden sm:inline">复制</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `已复制邮箱 ${email}` : ""}
      </span>
    </div>
  );
}
