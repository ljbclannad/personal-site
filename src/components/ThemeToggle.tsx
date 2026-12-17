"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/StudioIcons";

type Theme = "light" | "dark";

const STORAGE_KEY = "ljb-theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#09090B" : "#FAFAFA");
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "light" || stored === "dark") return;
      } catch {
        // Ignore storage read failure in restricted environments.
      }
      const next: Theme = event.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };

    media.addEventListener("change", handleSystemChange);
    return () => media.removeEventListener("change", handleSystemChange);
  }, []);

  const toggleTheme = () => {
    const current: Theme =
      theme ??
      (document.documentElement.classList.contains("dark") ? "dark" : "light");
    const next: Theme = current === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write failure.
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "切换到浅色模式" : "切换到深色模式"}
      aria-pressed={isDark}
      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-[background-color,color,border-color] duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
    >
      <span className="text-[var(--ink-primary)]" aria-hidden="true">
        {isDark ? (
          <SunIcon className="h-3.5 w-3.5" />
        ) : (
          <MoonIcon className="h-3.5 w-3.5" />
        )}
      </span>
      <span className="hidden sm:inline">
        {theme === null ? "主题" : isDark ? "浅色" : "深色"}
      </span>
    </button>
  );
}
