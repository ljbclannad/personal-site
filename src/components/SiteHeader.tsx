"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/StudioIcons";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { id: "products", href: "/#products", label: "在线产品" },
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
        } else if (window.scrollY + window.innerHeight >= doc.scrollHeight - 48) {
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

        for (const item of navLinks) {
          if (visibleMap.get(item.id)) {
            setActiveSection(item.id);
            return;
          }
        }

        const scrollProbe = window.scrollY + 240;
        let current: NavSectionId | null = null;
        for (const el of sectionElements) {
          if (el.offsetTop <= scrollProbe) {
            current = el.id as NavSectionId;
          }
        }
        setActiveSection(current);
      },
      {
        rootMargin: "-18% 0px -56% 0px",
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
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <div
        className="relative mx-auto max-w-[1120px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] backdrop-blur-md"
        style={{
          backgroundColor: "var(--bg-header-glass)",
          boxShadow: "var(--header-shadow)",
        }}
      >
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-4">
          <Link
            href="/"
            aria-label="返回 LJB.DEV 主页"
            className="group inline-flex items-center gap-2.5 rounded-xl py-0.5 pr-1 text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-90"
          >
            <BrandMark className="h-7 w-7 shrink-0" />
            <span
              translate="no"
              className="text-[15px] font-bold tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              LJB
              <span className="text-[var(--accent-blue)]">.</span>
              DEV
            </span>
          </Link>

          <nav
            aria-label="主导航"
            className="hidden items-center gap-1 rounded-full bg-[var(--bg-surface-subtle)]/80 p-1 md:flex"
          >
            {navLinks.map((item) => {
              const isActive = effectiveActive === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-full px-3 py-1 text-[13px] font-medium transition-[background-color,color,box-shadow] duration-150 ${
                    isActive
                      ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile compact pill nav */}
        <nav
          aria-label="移动端快速导航"
          className="flex items-center justify-between gap-1 border-t border-[var(--border-divider)] px-2.5 py-1.5 md:hidden"
        >
          {navLinks.map((item) => {
            const isActive = effectiveActive === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 ${
                  isActive
                    ? "bg-[var(--bg-surface-subtle)] font-semibold text-[var(--ink-primary)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Crisp 2px cobalt-to-emerald scroll progress bar */}
        <div
          aria-hidden="true"
          data-reading-progress={Math.round(progress * 100)}
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-transparent"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-emerald)]"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </header>
  );
}
