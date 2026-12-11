"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { PixelExternalIcon } from "@/components/PixelIcons";

const CAT_QUIPS = [
  "喵~ 来自《隔壁有只猫》",
  "趴在 macOS 菜单栏陪你写代码，不抢焦点。",
  "点我一下算摸猫，Outbox 重试队列一切安好。",
];

interface PixelCatCompanionProps {
  variant?: "footer" | "inline";
}

export function PixelCatCompanion({
  variant = "footer",
}: PixelCatCompanionProps) {
  const [open, setOpen] = useState(false);
  const [quipIndex, setQuipIndex] = useState(0);

  const handleToggle = () => {
    if (!open) {
      setOpen(true);
      setQuipIndex(0);
    } else {
      setQuipIndex((prev) => (prev + 1) % CAT_QUIPS.length);
    }
  };

  if (variant === "inline") {
    return (
      <div className="relative inline-flex items-center">
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          aria-label="点击与《隔壁有只猫》像素橘猫互动"
          className="group inline-flex items-center gap-2 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-primary)] shadow-[2px_2px_0_var(--shadow-hard)] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[var(--bg-surface-muted)]"
        >
          <img
            src={profile.catMascot.src}
            alt={profile.catMascot.alt}
            width={28}
            height={28}
            className="pixel-art-render h-7 w-7 object-contain"
          />
          <span className="font-[family-name:var(--font-pixel)] text-[11px] text-[var(--accent-warm)]">
            MEOW?
          </span>
        </button>

        {open ? (
          <div
            role="status"
            aria-live="polite"
            className="pixel-card absolute right-0 bottom-full z-20 mb-2 w-60 p-3 text-xs text-[var(--ink-primary)]"
          >
            <p className="font-medium leading-relaxed">{CAT_QUIPS[quipIndex]}</p>
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
              <a
                href="https://cat.manbangbang.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-primary)] underline underline-offset-2"
              >
                去看看隔壁有只猫
                <PixelExternalIcon className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                收起
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label="摸一摸《隔壁有只猫》像素橘猫，查看彩蛋寄语"
        className="group relative flex items-center gap-3 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-left shadow-[3px_3px_0_var(--shadow-hard)] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--bg-surface-muted)] hover:shadow-[4px_4px_0_var(--shadow-hard)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--shadow-hard)]"
      >
        <img
          src={profile.catMascot.src}
          alt={profile.catMascot.alt}
          width={52}
          height={52}
          loading="lazy"
          className="pixel-art-render h-13 w-13 shrink-0 object-contain"
        />
        <div className="min-w-0">
          <span className="block font-[family-name:var(--font-pixel)] text-[11px] text-[var(--accent-warm)]">
            CAT.COMPANION
          </span>
          <span className="block text-sm font-medium text-[var(--ink-primary)]">
            点一下桌边橘猫
          </span>
        </div>
      </button>

      {open ? (
        <div
          role="status"
          aria-live="polite"
          className="pixel-sheet max-w-sm px-3.5 py-2.5 text-sm text-[var(--ink-primary)]"
        >
          <p className="font-medium">{CAT_QUIPS[quipIndex]}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
            <a
              href="https://cat.manbangbang.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono font-medium text-[var(--accent-primary)] underline underline-offset-2"
            >
              cat.manbangbang.com
              <PixelExternalIcon className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={handleToggle}
              className="font-mono text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              再摸一次
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
