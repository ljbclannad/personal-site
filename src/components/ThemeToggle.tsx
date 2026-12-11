"use client";

import { useEffect, useState } from "react";
import { PixelMoonIcon, PixelSunIcon } from "@/components/PixelIcons";

type Theme = "light" | "dark";

const STORAGE_KEY = "ljb-theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#10141C" : "#ffffff");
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
      aria-label={isDark ? "切换到浅色极简模式" : "切换到深色工作台模式"}
      aria-pressed={isDark}
      className="pixel-btn pixel-btn-secondary px-2.5 py-1.5 text-xs font-medium"
    >
      <span className="text-[var(--accent-warm)]" aria-hidden="true">
        {isDark ? (
          <PixelSunIcon className="w-3.5 h-3.5" />
        ) : (
          <PixelMoonIcon className="w-3.5 h-3.5" />
        )}
      </span>
      <span className="font-[family-name:var(--font-pixel)] text-[11px] tracking-wide">
        {theme === null ? "THEME" : isDark ? "LIGHT" : "DARK"}
      </span>
    </button>
  );
}
