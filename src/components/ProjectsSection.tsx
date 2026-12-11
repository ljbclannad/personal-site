"use client";

import { useEffect, useState } from "react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { PixelExternalIcon, PixelStarIcon } from "@/components/PixelIcons";
import { MarginPixelAccents } from "@/components/AtmosphereDecor";

const VALID_CATEGORIES = new Set<ProjectCategory>([
  "all",
  "backend-ai",
  "indie-tools",
]);

function countByCategory(category: ProjectCategory): number {
  if (category === "all") return projects.length;
  return projects.filter((p) => p.category === category).length;
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const accentVar =
    project.accentColor === "amber"
      ? "var(--accent-warm)"
      : "var(--accent-primary)";
  const accentSoftVar =
    project.accentColor === "amber"
      ? "var(--accent-warm-soft)"
      : "var(--accent-primary-soft)";

  return (
    <article className="pixel-card-interactive relative flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-2.5 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-2 py-0.5 font-mono text-[11px] font-medium"
            style={{
              backgroundColor: accentSoftVar,
              color: accentVar,
            }}
          >
            <span
              className="inline-block h-2 w-2 shrink-0"
              style={{ backgroundColor: accentVar }}
              aria-hidden="true"
            />
            <span translate="no">{project.language}</span>
          </span>
          <span className="pixel-badge">{project.badge}</span>
          {typeof project.stars === "number" ? (
            <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[var(--accent-warm)]">
              <PixelStarIcon className="h-3.5 w-3.5" />
              <span>{project.stars}</span>
            </span>
          ) : null}
        </div>

        <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)]">
          <span translate="no">{project.name}</span>
          {project.subtitle ? (
            <span className="ml-2 text-base font-medium text-[var(--ink-secondary)]">
              {project.subtitle}
            </span>
          ) : null}
        </h3>

        <p className="mt-3 max-w-[66ch] text-[15px] leading-[1.8] text-[var(--ink-secondary)] sm:text-base">
          {project.summary}
        </p>

        {project.highlights.length > 0 ? (
          <ul className="mt-4 space-y-1.5 text-[15px] text-[var(--ink-primary)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-[1.78]">
                <span
                  className="mt-2 inline-block h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: accentVar }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              translate="no"
              className="bg-[var(--bg-surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`pixel-btn px-3 py-1.5 text-xs font-medium ${
                link.primary ? "pixel-btn-primary" : "pixel-btn-secondary"
              }`}
            >
              <span>{link.label}</span>
              <PixelExternalIcon className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function SideProjectFootnote({ project }: { project: ProjectItem }) {
  return (
    <article className="md:col-span-2 border-2 border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-5 py-4 transition-colors duration-150 hover:border-[var(--border-strong)]">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-[var(--bg-surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
              {project.badge}
            </span>
            <span
              translate="no"
              className="font-mono text-[11px] text-[var(--ink-secondary)]"
            >
              {project.language} · macOS
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-[var(--ink-primary)]">
            <span translate="no">{project.name}</span>
            {project.subtitle ? (
              <span className="ml-1.5 text-sm font-normal text-[var(--ink-secondary)]">
                （{project.subtitle}）
              </span>
            ) : null}
          </h3>
          <p className="mt-1 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <span>{link.label}</span>
              <PixelExternalIcon className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("category") as ProjectCategory | null;
    if (initial && VALID_CATEGORIES.has(initial)) {
      setActiveCategory(initial);
    }
  }, []);

  const handleSelectCategory = (category: ProjectCategory) => {
    setActiveCategory(category);
    try {
      const url = new URL(window.location.href);
      if (category === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", category);
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history API errors in constrained contexts.
    }
  };

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="band-paper scroll-mt-20 py-14 sm:py-16"
    >
      <MarginPixelAccents variant="paper" />
      <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[var(--border-strong)] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
              OPEN SOURCE &amp; TOOLS
            </p>
            <h2
              id="projects-heading"
              className="mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              开源项目与工程工具
            </h2>
          </div>

          <div
            role="group"
            aria-label="按类别筛选项目"
            className="flex flex-wrap items-center gap-2"
          >
            {projectCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              const count = countByCategory(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`pixel-btn px-3 py-1.5 text-xs font-medium ${
                    isSelected ? "pixel-btn-primary" : "pixel-btn-secondary"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-85">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project) =>
            project.sideProject ? (
              <SideProjectFootnote key={project.id} project={project} />
            ) : (
              <ProjectCard key={project.id} project={project} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
