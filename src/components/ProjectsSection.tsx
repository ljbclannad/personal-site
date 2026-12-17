"use client";

import { useEffect, useState } from "react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ArrowUpRightIcon, StarIcon } from "@/components/StudioIcons";

const VALID_CATEGORIES = new Set<ProjectCategory>([
  "all",
  "backend-ai",
  "indie-tools",
]);

function countPrimaryByCategory(category: ProjectCategory): number {
  const list = projects.filter((p) => !p.sideProject);
  if (category === "all") return list.length;
  return list.filter((p) => p.category === category).length;
}

function getAccentDotColor(accent: ProjectItem["accentColor"]): string {
  switch (accent) {
    case "emerald":
      return "var(--accent-emerald)";
    case "blue":
      return "var(--accent-blue)";
    case "amber":
      return "var(--accent-amber)";
    default:
      return "var(--ink-muted)";
  }
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const dotColor = getAccentDotColor(project.accentColor);

  return (
    <article className="bento-card-interactive flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-primary)]">
              <span
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: dotColor }}
                aria-hidden="true"
              />
              <span translate="no">{project.language}</span>
            </span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              {project.badge}
            </span>
          </div>

          {typeof project.stars === "number" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-amber-soft)] px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[var(--accent-amber)]">
              <StarIcon className="h-3 w-3" />
              <span>{project.stars}</span>
            </span>
          ) : null}
        </div>

        <h3 className="mt-3.5 text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          <span translate="no">{project.name}</span>
        </h3>

        <p className="mt-2 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
          {project.summary}
        </p>

        {project.highlights.length > 0 ? (
          <ul className="mt-3.5 space-y-1.5 text-[14px] leading-[1.68] text-[var(--ink-primary)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rounded-full opacity-75"
                  style={{ backgroundColor: dotColor }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-divider)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} translate="no" className="studio-pill">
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
              className="studio-btn studio-btn-secondary px-3 py-1.5 text-xs font-medium"
            >
              <span>{link.label}</span>
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function SideProjectFootnote({ project }: { project: ProjectItem }) {
  return (
    <article className="mt-5 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 px-5 py-3.5 transition-[border-color] duration-150 hover:border-[var(--border-hover)]">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="rounded-full bg-[var(--bg-surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
            {project.badge}
          </span>
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
            <span translate="no">{project.name}</span>
            {project.subtitle ? (
              <span className="ml-1 font-normal text-[var(--ink-secondary)]">
                （{project.subtitle}）
              </span>
            ) : null}
          </h3>
          <p className="text-[13.5px] text-[var(--ink-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-[color,border-color] duration-150 hover:border-[var(--border-hover)] hover:text-[var(--ink-primary)]"
            >
              <span>{link.label}</span>
              <ArrowUpRightIcon className="h-3 w-3" />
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

  const primaryProjects = filteredProjects.filter(
    (project) => !project.sideProject
  );
  const sideProjects = filteredProjects.filter(
    (project) => project.sideProject
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 pt-14 sm:pt-18"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[28px]"
            >
              开源项目与工程工具
            </h2>
            <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
              围绕异步一致性、国产数据库迁移与本地工作区治理沉淀的公开代码库。
            </p>
          </div>

          <div
            role="group"
            aria-label="按类别筛选开源项目"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          >
            {projectCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              const count = countPrimaryByCategory(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-[background-color,color] duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {primaryProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {sideProjects.map((project) => (
          <SideProjectFootnote key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
