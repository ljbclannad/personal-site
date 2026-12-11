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
import { CaseStudyDiagram } from "@/components/ArchitectureDiagrams";
import {
  PixelArrowRightIcon,
  PixelGithubIcon,
  PixelMailIcon,
} from "@/components/PixelIcons";
import {
  HeroBlueprintBg,
  MarginPixelAccents,
  PixelChapterDivider,
} from "@/components/AtmosphereDecor";

const skillDomainStyles: Record<
  string,
  { dot: string; wash: string; border: string }
> = {
  backend: {
    dot: "var(--domain-backend)",
    wash: "var(--domain-backend-soft)",
    border: "color-mix(in srgb, var(--domain-backend) 32%, var(--border-subtle))",
  },
  "data-middleware": {
    dot: "var(--domain-data)",
    wash: "var(--domain-data-soft)",
    border: "color-mix(in srgb, var(--domain-data) 30%, var(--border-subtle))",
  },
  "ai-agent": {
    dot: "var(--domain-ai)",
    wash: "var(--domain-ai-soft)",
    border: "color-mix(in srgb, var(--domain-ai) 32%, var(--border-subtle))",
  },
  delivery: {
    dot: "var(--domain-delivery)",
    wash: "var(--domain-delivery-soft)",
    border: "color-mix(in srgb, var(--domain-delivery) 32%, var(--border-subtle))",
  },
};

const heroFocusStrip = [
  "Outbox 异步与权限架构",
  "Spring AI / ReAct Agent",
  "MySQL ↔ 崖山迁移核查",
];

export default function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />

      <main id="main-content" className="w-full flex-1">
        {/* HERO — Rational Swiss-Grid × Bauhaus Geometric Engineering Blueprint */}
        <section
          aria-labelledby="hero-heading"
          className="hero-reveal relative w-full overflow-hidden border-b border-[var(--border-divider)]"
        >
          <HeroBlueprintBg />

          <div className="relative z-10 mx-auto max-w-[1060px] px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:pt-18 lg:pb-22">
            <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-10">
              {/* Left Editorial Intro */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3 py-1 text-xs font-medium text-[var(--ink-primary)] backdrop-blur-[2px]">
                  <span
                    className="inline-block h-2 w-2 shrink-0 bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{profile.tagline}</span>
                </div>

                <h1
                  id="hero-heading"
                  className="mt-5 text-[32px] leading-[1.22] font-bold tracking-tight text-[var(--ink-primary)] sm:text-[42px]"
                >
                  {profile.headline}
                </h1>

                <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.9] text-[var(--ink-primary)]/92 sm:text-[18px]">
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
                    href="#case-studies"
                    className="pixel-btn pixel-btn-secondary px-4 py-2.5 text-sm font-medium"
                  >
                    工程实践与履历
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
                    href={`mailto:${profile.email}`}
                    title={profile.email}
                    aria-label={`发送邮件至 ${profile.email}`}
                    className="pixel-btn pixel-btn-secondary px-4 py-2.5 text-sm font-medium"
                  >
                    <PixelMailIcon className="h-4 w-4" />
                    <span translate="no">Email</span>
                  </a>
                </div>

                {/* Lightweight borderless single-line engineering focus strip */}
                <p
                  aria-label="核心工程方向"
                  className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] font-medium text-[var(--ink-secondary)]"
                >
                  {heroFocusStrip.map((focus, index) => (
                    <span
                      key={focus}
                      className="inline-flex items-center gap-2.5"
                    >
                      {index > 0 ? (
                        <span
                          aria-hidden="true"
                          className="text-[10px] text-[var(--accent-primary)] opacity-80"
                        >
                          ◆
                        </span>
                      ) : null}
                      <span>{focus}</span>
                    </span>
                  ))}
                </p>
              </div>

              {/* Right Engineering Dossier Stack (Signature Anchor Cards) */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                {/* Avatar Profile Card with pulsing online status & subtle hover lift */}
                <div className="pixel-card bg-[var(--bg-surface)]/95 p-3.5 backdrop-blur-[2px] transition-[transform,box-shadow,border-color] duration-150 ease-out hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-[3px_3px_0_var(--shadow-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="flex items-center gap-4">
                    <div className="shrink-0 border border-[var(--border-strong)] bg-[var(--bg-polaroid)] p-1">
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
                          ENGINEER.ID
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                          <span
                            className="pixel-pulse inline-block h-2 w-2 shrink-0 bg-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>ACTIVE · {profile.location}</span>
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <p
                          translate="no"
                          className="truncate font-mono text-sm font-semibold text-[var(--ink-primary)]"
                        >
                          {profile.handle}
                        </p>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--ink-secondary)]">
                          {profile.yearsOfExperience} YRS
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        Java Backend &amp; AI Agent Systems
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <span translate="no" className="pixel-badge">
                          Spring Boot 3
                        </span>
                        <span translate="no" className="pixel-badge">
                          ReAct Agent
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                    <span
                      translate="no"
                      className="shrink-0 font-mono text-[11px] font-semibold text-[var(--accent-primary)]"
                    >
                      CONTACT
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-[var(--ink-primary)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                    >
                      <PixelMailIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                      <span translate="no" className="truncate">
                        {profile.email}
                      </span>
                    </a>
                  </div>
                </div>

                {/* System / Engineering Snapshot Telemetry Card */}
                <aside
                  aria-label="核心工程栈快照"
                  className="pixel-card overflow-hidden bg-[var(--bg-surface)]/95 backdrop-blur-[2px]"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2">
                    <span
                      translate="no"
                      className="font-[family-name:var(--font-pixel)] text-[11px] font-bold text-[var(--accent-primary)]"
                    >
                      SYSTEM.SPEC
                    </span>
                    <span
                      translate="no"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      <span
                        className="inline-block h-2 w-2 bg-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      JAVA · AI SYSTEMS
                    </span>
                  </div>

                  <dl className="divide-y divide-[var(--border-subtle)] px-3.5 py-1.5">
                    {profile.systemSpecs.map((row) => (
                      <div
                        key={row.key}
                        className="flex items-baseline justify-between gap-3 py-2 text-xs"
                      >
                        <dt
                          translate="no"
                          className="shrink-0 font-mono text-[11px] font-semibold text-[var(--accent-primary)]"
                        >
                          {row.key}
                        </dt>
                        <dd className="min-w-0 text-right font-mono text-[11.5px] text-[var(--ink-primary)]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 1 — PROJECTS (Paper Dot-Grid · Signature Pixel Anchor Cards) */}
        <ProjectsSection />

        <PixelChapterDivider label="CHAPTER · ARCHITECTURE" />

        {/* BAND 2 — ENGINEERING CASE STUDIES (Blueprint Spec Sheets + Pixel Diagrams) */}
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="band-linen scroll-mt-20 py-14 sm:py-16"
        >
          <MarginPixelAccents variant="linen" section="case-studies" />
          <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-8">
            <div className="border-b border-[var(--border-divider)] pb-4">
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

            <div className="mt-6 space-y-6">
              {caseStudies.map((study) => (
                <article
                  key={study.id}
                  className="editorial-spec-sheet overflow-hidden"
                >
                  {/* Bespoke Pixel Architecture Micro-Diagram */}
                  <CaseStudyDiagram studyId={study.id} />

                  <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
                    <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-[var(--border-subtle)] lg:pr-6">
                      <div>
                        <span className="inline-block border border-[var(--accent-primary)]/25 bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                          {study.domain}
                        </span>
                        <h3 className="mt-3 text-xl font-bold leading-snug text-[var(--ink-primary)]">
                          {study.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-[1.8] text-[var(--ink-secondary)]">
                          {study.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                        {study.keywords.map((keyword) => (
                          <span key={keyword} className="editorial-tag">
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
                        <p className="mt-1.5 text-[15px] leading-[1.82] text-[var(--ink-primary)]">
                          {study.challenge}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                          关键方案与治理机制
                        </h4>
                        <ul className="mt-2 space-y-2 text-[15px] leading-[1.82] text-[var(--ink-primary)]">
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
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PixelChapterDivider label="CHAPTER · STACK" />

        {/* BAND 3 — SKILLS MATRIX (Calm Soft-Tinted Editorial Panels with Domain Dots) */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="band-paper scroll-mt-20 py-14 sm:py-16"
        >
          <MarginPixelAccents variant="paper" section="skills" />
          <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-8">
            <div className="border-b border-[var(--border-divider)] pb-4">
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

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {skillGroups.map((group) => {
                const domain =
                  skillDomainStyles[group.id] ?? skillDomainStyles.delivery;

                return (
                  <div
                    key={group.id}
                    className="editorial-panel border-dashed p-5 sm:p-6"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${domain.wash} 0%, transparent 72%)`,
                      borderColor: domain.border,
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="flex items-center gap-2.5 text-lg font-bold text-[var(--ink-primary)]">
                        <span
                          aria-hidden="true"
                          className="inline-block h-2.5 w-2.5 shrink-0"
                          style={{ backgroundColor: domain.dot }}
                        />
                        <span>{group.title}</span>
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
                        <span key={item} className="editorial-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <PixelChapterDivider label="CHAPTER · TIMELINE" />

        {/* BAND 4 — EXPERIENCE TIMELINE (Breathable Editorial Paper Timeline, No Heavy Cards) */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="band-linen scroll-mt-20 py-14 sm:py-16"
        >
          <MarginPixelAccents variant="linen" section="experience" />
          <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-8">
            <div className="border-b border-[var(--border-divider)] pb-4">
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

            <ol className="relative mt-8 before:absolute before:top-4 before:bottom-4 before:left-[7px] before:w-px before:bg-[var(--border-divider)]">
              {experiences.map((item, index) => (
                <li
                  key={item.id}
                  className={`relative pl-8 sm:pl-10 ${
                    index === 0 ? "pt-1 pb-7" : "py-7"
                  } ${
                    index < experiences.length - 1
                      ? "border-b border-dashed border-[var(--border-subtle)]"
                      : "pb-2"
                  }`}
                >
                  {/* Pixel square (active current role) or crisp pixel diamond marker */}
                  {item.current ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-0 flex h-4 w-4 items-center justify-center border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]"
                    >
                      <span className="pixel-pulse h-2 w-2 bg-[var(--accent-primary)]" />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute top-8.5 left-[2.5px] h-2.5 w-2.5 rotate-45 border border-[var(--border-hover)] bg-[var(--bg-band-alt)]"
                    />
                  )}

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                          {item.company}
                        </h3>
                        <span className="text-sm font-normal text-[var(--ink-secondary)]">
                          {item.location}
                        </span>
                        {item.current ? (
                          <span
                            translate="no"
                            className="inline-flex items-center gap-1 border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-primary)]"
                          >
                            CURRENT
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--accent-primary)]">
                        {item.role}
                      </p>
                    </div>
                    <time className="shrink-0 font-mono text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
                      {item.period}
                    </time>
                  </div>

                  <ul className="mt-3 max-w-[74ch] space-y-1.5 text-[15px] leading-[1.82] text-[var(--ink-secondary)]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--ink-secondary)] opacity-75"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            {/* Compact Bordered Education Footer Strip */}
            <div className="mt-8 flex flex-col justify-between gap-2 border border-[var(--border-subtle)] bg-[var(--bg-panel-soft)] px-5 py-3.5 sm:flex-row sm:items-center">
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
          </div>
        </section>

        <PixelChapterDivider label="CHAPTER · FIELD NOTES" />

        {/* BAND 5 — ENGINEERING NOTES (Refined Editorial Index List, No Stacked Boxes) */}
        <section
          id="notes"
          aria-labelledby="notes-heading"
          className="band-paper scroll-mt-20 py-14 sm:py-16"
        >
          <MarginPixelAccents variant="paper" section="notes" />
          <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-8">
            <div className="border-b border-[var(--border-divider)] pb-4">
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

            <div className="mt-2 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              {notes.map((note) => (
                <Link
                  key={note.slug}
                  href={`/notes/${note.slug}/`}
                  className="group block -mx-3 px-3 py-6 transition-colors duration-150 hover:bg-[var(--bg-surface)]/80 sm:-mx-4 sm:px-4 sm:py-7"
                >
                  <article className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums text-[var(--ink-secondary)]">
                        <time dateTime={note.publishedAt}>
                          {formatIsoDate(note.publishedAt)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>约 {note.readingMinutes} 分钟阅读</span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold leading-snug text-[var(--ink-primary)] transition-colors duration-150 group-hover:text-[var(--accent-primary)] sm:text-xl">
                        {note.title}
                      </h3>

                      <p className="mt-2 max-w-[66ch] text-[15px] leading-[1.82] text-[var(--ink-secondary)]">
                        {note.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-3 md:items-end md:pt-1">
                      <div className="flex flex-wrap gap-1.5 md:justify-end">
                        {note.tags.map((tag) => (
                          <span
                            key={tag}
                            translate="no"
                            className="editorial-tag"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                        <span>阅读全文</span>
                        <PixelArrowRightIcon className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
