"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PixelTerminalMark } from "@/components/PixelIcons";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { id: "projects", href: "/#projects", label: "开源项目" },
  { id: "case-studies", href: "/#case-studies", label: "工程实践" },
  { id: "experience", href: "/#experience", label: "履历" },
  { id: "notes", href: "/#notes", label: "笔记" },
] as const;

type NavSectionId = (typeof navLinks)[number]["id"];

export function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/" || pathname === "";
  const isNotesPage = pathname?.startsWith("/notes") ?? false;

  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);

  // 2px reading progress bar (compositor-friendly scaleX)
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(ratio);

      if (isHomePage) {
        if (window.scrollY < 160) {
          setActiveSection(null);
        } else if (window.scrollY + window.innerHeight >= doc.scrollHeight - 40) {
          setActiveSection("notes");
        }
      }
    };

    const handleScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isHomePage]);

  // IntersectionObserver Scroll Spy on homepage
  useEffect(() => {
    if (!isHomePage) {
      setActiveSection(isNotesPage ? "notes" : null);
      return;
    }

    const sectionElements = navLinks
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const visibleMap = new Map<NavSectionId, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id as NavSectionId, entry.isIntersecting);
        }

        if (window.scrollY < 160) {
          setActiveSection(null);
          return;
        }

        // Pick the topmost currently intersecting nav section
        for (const item of navLinks) {
          if (visibleMap.get(item.id)) {
            setActiveSection(item.id);
            return;
          }
        }

        // Fallback when between observed bands (e.g., over #skills)
        const scrollProbe = window.scrollY + 220;
        let current: NavSectionId | null = null;
        for (const el of sectionElements) {
          if (el.offsetTop <= scrollProbe) {
            current = el.id as NavSectionId;
          }
        }
        setActiveSection(current);
      },
      {
        rootMargin: "-20% 0px -56% 0px",
        threshold: [0, 0.1],
      }
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHomePage, isNotesPage]);

  const effectiveActive: NavSectionId | null = isNotesPage
    ? "notes"
    : activeSection;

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
          <span className="flex h-8 w-8 items-center justify-center border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--shadow-hard)] transition-transform duration-150 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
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
            {navLinks.map((item) => {
              const isActive = effectiveActive === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-[var(--ink-primary)]"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]"
                    />
                  ) : null}
                  <span>{item.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 bottom-0 left-2 h-0.5 bg-[var(--accent-primary)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
        </div>
      </div>

      {/* Compact mobile section bar */}
      <nav
        aria-label="移动端快速导航"
        className="flex items-center justify-around border-t border-[var(--border-subtle)] px-3 py-1.5 md:hidden"
      >
        {navLinks.map((item) => {
          const isActive = effectiveActive === item.id;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={`relative inline-flex items-center gap-1 px-2 py-1 text-xs font-medium transition-colors duration-150 ${
                isActive
                  ? "font-semibold text-[var(--accent-primary)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]"
                />
              ) : null}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* 2px Pixel Reading Progress Bar */}
      <div
        aria-hidden="true"
        data-reading-progress={Math.round(progress * 100)}
        className="pointer-events-none absolute right-0 -bottom-[2px] left-0 h-[2px] overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-[var(--accent-primary)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
