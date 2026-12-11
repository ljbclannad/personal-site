import Link from "next/link";
import { profile } from "@/data/profile";
import {
  caseStudies,
  education,
  experiences,
  skillGroups,
} from "@/data/experience";
import { getAllNotes } from "@/data/notes";
import { formatIsoDate } from "@/lib/format";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectsSection } from "@/components/ProjectsSection";
import {
  PixelExternalIcon,
  PixelGithubIcon,
} from "@/components/PixelIcons";

export default function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1060px] flex-1 px-4 sm:px-8"
      >
        {/* HERO */}
        <section
          aria-labelledby="hero-heading"
          className="hero-reveal border-b-2 border-[var(--border-strong)] py-10 sm:py-14 lg:py-16"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--ink-primary)] shadow-[2px_2px_0_var(--shadow-hard)]">
                <span
                  className="inline-block h-2 w-2 shrink-0 bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{profile.tagline}</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-4xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl"
              >
                <span>{profile.nameZh}</span>
                <span
                  translate="no"
                  className="font-mono text-xl font-medium text-[var(--ink-secondary)] sm:text-2xl"
                >
                  {profile.nameEn}
                </span>
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-[1.85] text-[var(--ink-secondary)] sm:text-[17px]">
                {profile.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="pixel-btn pixel-btn-primary px-4 py-2.5 text-sm font-semibold"
                >
                  查看开源项目
                </a>
                <a
                  href="https://github.com/ljbclannad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn pixel-btn-secondary px-4 py-2.5 text-sm font-medium"
                >
                  <PixelGithubIcon className="h-4 w-4" />
                  <span translate="no">GitHub</span>
                </a>
                <a
                  href="https://cat.manbangbang.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn pixel-btn-secondary px-4 py-2.5 text-sm font-medium"
                >
                  <span>隔壁有只猫官网</span>
                  <PixelExternalIcon className="h-3.5 w-3.5 text-[var(--accent-warm)]" />
                </a>
              </div>

              {/* Focus ledger strip */}
              <div className="mt-8 grid grid-cols-1 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] sm:grid-cols-3">
                {profile.focusAreas.map((area, index) => (
                  <div
                    key={area.label}
                    className={`p-3.5 ${
                      index > 0
                        ? "border-t-2 border-[var(--border-strong)] sm:border-t-0 sm:border-l-2"
                        : ""
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {area.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Studio Pixel Stack */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* Avatar Profile Card */}
              <div className="pixel-card p-3.5">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 border-2 border-[var(--border-strong)] bg-[var(--bg-polaroid)] p-1">
                    <img
                      src={profile.avatar.src}
                      alt={profile.avatar.alt}
                      width={profile.avatar.width}
                      height={profile.avatar.height}
                      fetchPriority="high"
                      className="h-20 w-20 object-cover sm:h-24 sm:w-24"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        translate="no"
                        className="font-[family-name:var(--font-pixel)] text-xs font-bold text-[var(--accent-primary)]"
                      >
                        PROFILE.ID
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[var(--ink-secondary)]">
                        {profile.yearsOfExperience} YRS
                      </span>
                    </div>
                    <p
                      translate="no"
                      className="mt-1 truncate font-mono text-sm font-semibold text-[var(--ink-primary)]"
                    >
                      {profile.handle}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {profile.location} · Java / Spring AI / Swift
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="pixel-badge">Outbox</span>
                      <span className="pixel-badge">ReAct Agent</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desk & Cat Vignette Postcard (framed warm mat for Light & Dark harmony) */}
              <figure className="pixel-card overflow-hidden">
                <div className="border-b-2 border-[var(--border-strong)] bg-[var(--bg-polaroid)] p-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#23211C]/20 bg-[#F7F4EC]">
                    <img
                      src={profile.deskVignette.src}
                      alt={profile.deskVignette.alt}
                      width={profile.deskVignette.width}
                      height={profile.deskVignette.height}
                      fetchPriority="high"
                      className="h-full w-full scale-[1.68] object-cover object-[50%_52%]"
                    />
                  </div>
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                  <span className="text-[var(--ink-secondary)]">
                    {profile.deskVignette.caption}
                  </span>
                  <a
                    href="https://cat.manbangbang.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    translate="no"
                    className="shrink-0 font-[family-name:var(--font-pixel)] text-[10px] text-[var(--accent-warm)] hover:underline"
                  >
                    CAT.APP
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <ProjectsSection />

        {/* ENGINEERING CASE STUDIES */}
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="scroll-mt-24 border-t-2 border-[var(--border-strong)] py-14 sm:py-16"
        >
          <div className="border-b-2 border-[var(--border-strong)] pb-4">
            <p className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
              ARCHITECTURE &amp; SYSTEMS
            </p>
            <h2
              id="case-studies-heading"
              className="mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              代表性工程实践
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                className="pixel-sheet grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between lg:col-span-5 lg:border-r-2 lg:border-[var(--border-subtle)] lg:pr-6">
                  <div>
                    <span className="inline-block border border-[var(--border-strong)] bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                      {study.domain}
                    </span>
                    <h3 className="mt-3 text-xl font-bold leading-snug text-[var(--ink-primary)]">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {study.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="bg-[var(--bg-surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                      业务背景与挑战
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {study.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                      关键方案与治理机制
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {study.architecture.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS MATRIX (Unified Drafting Spec Sheet) */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-24 border-t-2 border-[var(--border-strong)] py-14 sm:py-16"
        >
          <div className="border-b-2 border-[var(--border-strong)] pb-4">
            <p className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
              TECH STACK
            </p>
            <h2
              id="skills-heading"
              className="mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              技术栈与工程能力
            </h2>
          </div>

          <div className="pixel-card mt-6 grid grid-cols-1 md:grid-cols-2">
            {skillGroups.map((group, index) => {
              const borderClasses = [
                index > 0 ? "border-t-2 border-[var(--border-strong)]" : "",
                index === 1 ? "md:border-t-0 md:border-l-2" : "",
                index === 3 ? "md:border-l-2" : "",
              ].join(" ");

              return (
                <div key={group.id} className={`p-5 sm:p-6 ${borderClasses}`}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                      {group.title}
                    </h3>
                    <span
                      translate="no"
                      className="font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {group.subtitle}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="pixel-badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-24 border-t-2 border-[var(--border-strong)] py-14 sm:py-16"
        >
          <div className="border-b-2 border-[var(--border-strong)] pb-4">
            <p className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
              TIMELINE · 2018–2026
            </p>
            <h2
              id="experience-heading"
              className="mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              工作经历与教育背景
            </h2>
          </div>

          <ol className="relative mt-8 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:bg-[var(--border-strong)]">
            {experiences.map((item) => (
              <li key={item.id} className="relative pl-8">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 left-0 h-4 w-4 border-2 border-[var(--border-strong)] ${
                    item.current
                      ? "bg-[var(--accent-primary)]"
                      : "bg-[var(--bg-surface)]"
                  }`}
                />

                <div className="pixel-sheet p-5">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                        {item.company}
                        <span className="ml-2 text-sm font-normal text-[var(--ink-secondary)]">
                          {item.location}
                        </span>
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--accent-primary)]">
                        {item.role}
                      </p>
                    </div>
                    <time className="shrink-0 font-mono text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
                      {item.period}
                    </time>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--ink-secondary)]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          {/* Education Row */}
          <div className="pixel-sheet mt-6 flex flex-col justify-between gap-2 bg-[var(--bg-surface-muted)] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-[family-name:var(--font-pixel)] text-[11px] text-[var(--accent-primary)]">
                EDUCATION
              </span>
              <span className="font-bold text-[var(--ink-primary)]">
                {education.school}
              </span>
              <span className="text-sm text-[var(--ink-secondary)]">
                {education.degree} · {education.major}
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-[var(--ink-secondary)]">
              {education.period}
            </span>
          </div>
        </section>

        {/* ENGINEERING NOTES */}
        <section
          id="notes"
          aria-labelledby="notes-heading"
          className="scroll-mt-24 border-t-2 border-[var(--border-strong)] py-14 sm:py-16"
        >
          <div className="border-b-2 border-[var(--border-strong)] pb-4">
            <p className="font-[family-name:var(--font-pixel)] text-xs text-[var(--accent-primary)]">
              FIELD NOTES
            </p>
            <h2
              id="notes-heading"
              className="mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              工程笔记
            </h2>
          </div>

          <div className="mt-6 divide-y-2 divide-[var(--border-strong)] border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[4px_4px_0_var(--shadow-hard)]">
            {notes.map((note) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}/`}
                className="group block p-5 transition-colors duration-150 hover:bg-[var(--bg-surface-muted)] sm:p-6"
              >
                <article className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums text-[var(--ink-secondary)]">
                      <time dateTime={note.publishedAt}>
                        {formatIsoDate(note.publishedAt)}
                      </time>
                      <span>·</span>
                      <span>约 {note.readingMinutes} 分钟阅读</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-[var(--ink-primary)] transition-colors duration-150 group-hover:text-[var(--accent-primary)] sm:text-xl">
                      {note.title}
                    </h3>

                    <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {note.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
                    <div className="flex flex-wrap gap-1.5 md:justify-end">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          translate="no"
                          className="pixel-badge"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] underline-offset-4 group-hover:underline">
                      阅读全文
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
