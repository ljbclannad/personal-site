"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { PixelExternalIcon, PixelStarIcon } from "@/components/PixelIcons";

const VALID_CATEGORIES = new Set<ProjectCategory>([
  "all",
  "backend-ai",
  "indie-tools",
]);

function countByCategory(category: ProjectCategory): number {
  if (category === "all") return projects.length;
  return projects.filter((p) => p.category === category).length;
}

function ProjectCard({
  project,
  wide = false,
}: {
  project: ProjectItem;
  wide?: boolean;
}) {
  const isCatNeighbor = project.id === "catneighbor";
  const accentVar =
    project.accentColor === "amber"
      ? "var(--accent-warm)"
      : "var(--accent-primary)";
  const accentSoftVar =
    project.accentColor === "amber"
      ? "var(--accent-warm-soft)"
      : "var(--accent-primary-soft)";

  return (
    <article
      className={`pixel-card-interactive relative flex flex-col justify-between p-5 sm:p-6 ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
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
          </div>

          {isCatNeighbor ? (
            <div className="shrink-0">
              <img
                src={profile.catMascot.src}
                alt={profile.catMascot.alt}
                width={64}
                height={64}
                loading="lazy"
                className="pixel-art-render h-16 w-16 object-contain"
              />
            </div>
          ) : null}
        </div>

        <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
          {project.summary}
        </p>

        <ul
          className={`mt-4 space-y-1.5 text-sm text-[var(--ink-primary)] ${
            wide ? "md:grid md:grid-cols-2 md:gap-x-6 md:space-y-0" : ""
          }`}
        >
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 leading-relaxed">
              <span
                className="mt-2 inline-block h-1.5 w-1.5 shrink-0"
                style={{ backgroundColor: accentVar }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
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
      className="scroll-mt-24 py-14 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[var(--border-strong)] pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
            OPEN SOURCE &amp; INDIE
          </p>
          <h2
            id="projects-heading"
            className="mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
          >
            开源项目与独立作品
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
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            wide={activeCategory === "all" && index === 0}
          />
        ))}
      </div>
    </section>
  );
}
