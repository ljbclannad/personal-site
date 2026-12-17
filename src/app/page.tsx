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
import { LiveProductsSection } from "@/components/LiveProductsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CaseStudyDiagram } from "@/components/ArchitectureDiagrams";
import { CopyEmailControl } from "@/components/CopyEmailButton";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CpuIcon,
  DatabaseIcon,
  GithubIcon,
  LayersIcon,
  TerminalIcon,
} from "@/components/StudioIcons";

function SkillDomainIcon({ id }: { id: string }) {
  switch (id) {
    case "backend":
      return <LayersIcon className="h-4 w-4 text-[var(--accent-amber)]" />;
    case "data-middleware":
      return <DatabaseIcon className="h-4 w-4 text-[var(--accent-blue)]" />;
    case "ai-agent":
      return <CpuIcon className="h-4 w-4 text-[var(--accent-emerald)]" />;
    default:
      return <TerminalIcon className="h-4 w-4 text-[var(--ink-secondary)]" />;
  }
}

function getDomainBadgeStyle(id: string): {
  bg: string;
  border: string;
} {
  switch (id) {
    case "backend":
      return {
        bg: "var(--accent-amber-soft)",
        border: "var(--accent-amber-border)",
      };
    case "data-middleware":
      return {
        bg: "var(--accent-blue-soft)",
        border: "var(--accent-blue-border)",
      };
    case "ai-agent":
      return {
        bg: "var(--accent-emerald-soft)",
        border: "var(--accent-emerald-border)",
      };
    default:
      return {
        bg: "var(--bg-surface-subtle)",
        border: "var(--border-subtle)",
      };
  }
}

export default function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />

      <main id="main-content" className="w-full flex-1">
        {/* SECTION 1 — HERO BENTO GRID (12-col Asymmetric Modern Studio Layout) */}
        <section
          aria-labelledby="hero-heading"
          className="hero-reveal pt-6 sm:pt-8"
        >
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-12 gap-5">
              {/* Primary Hero Card (col-span-12 lg:col-span-8) */}
              <div
                className="bento-card relative col-span-12 flex flex-col justify-between overflow-hidden p-6 sm:p-8 lg:col-span-8 lg:p-9"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 58% 48% at 96% 4%, var(--ambient-blue), transparent 72%)",
                }}
              >
                <div>
                  {/* Status pill + Studio handle badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-emerald)]">
                      <span
                        className="live-pulse inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--accent-emerald)]"
                        aria-hidden="true"
                      />
                      <span>{profile.statusLine}</span>
                    </div>

                    <span
                      translate="no"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-secondary)]"
                    >
                      {profile.handle}
                    </span>
                  </div>

                  {/* Display Headline */}
                  <h1
                    id="hero-heading"
                    className="mt-6 max-w-[22ch] text-[30px] leading-[1.18] font-bold tracking-[-0.035em] text-[var(--ink-primary)] sm:text-[40px] lg:text-[44px]"
                  >
                    {profile.headline}
                  </h1>

                  {/* Concise Lead Copy */}
                  <p className="mt-4 max-w-[60ch] text-[15.5px] leading-[1.78] text-[var(--ink-secondary)] sm:text-[16px]">
                    深耕 Java 后端架构、高可靠异步系统与 Spring AI / ReAct Agent
                    工程落地；近期围绕开发者信息流与大模型迭代回归，独立交付了{" "}
                    <strong
                      translate="no"
                      className="font-semibold text-[var(--ink-primary)]"
                    >
                      eval-lens
                    </strong>{" "}
                    与{" "}
                    <strong
                      translate="no"
                      className="font-semibold text-[var(--ink-primary)]"
                    >
                      Fathom
                    </strong>{" "}
                    两款在线 AI 工具。
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#products"
                    className="studio-btn studio-btn-primary px-4 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>体验在线产品</span>
                    <ArrowDownIcon className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href="https://github.com/ljbclannad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn studio-btn-secondary px-4 py-2.5 text-[13.5px]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span translate="no">GitHub</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                  </a>

                  <CopyEmailControl email={profile.email} />
                </div>
              </div>

              {/* Engineering Snapshot Bento Card (col-span-12 lg:col-span-4) */}
              <aside
                aria-label="工程数据与核心技术栈快照"
                className="bento-card col-span-12 flex flex-col justify-between p-5 sm:p-6 lg:col-span-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                      工程快照
                    </h2>
                    <span
                      translate="no"
                      className="font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      Java · AI Systems
                    </span>
                  </div>

                  {/* 2x2 Metric Tiles */}
                  <dl className="mt-4 grid grid-cols-2 gap-3">
                    {profile.metrics.map((metric) => {
                      const valueColor =
                        metric.accent === "emerald"
                          ? "text-[var(--accent-emerald)]"
                          : metric.accent === "blue"
                            ? "text-[var(--accent-blue)]"
                            : "text-[var(--ink-primary)]";

                      return (
                        <div
                          key={metric.id}
                          className="bento-inset flex flex-col justify-between p-3.5"
                        >
                          <dd
                            className={`font-mono text-xl font-bold tracking-[-0.03em] tabular-nums sm:text-[22px] ${valueColor}`}
                          >
                            {metric.value}
                          </dd>
                          <dt className="mt-1.5 text-[12px] leading-snug text-[var(--ink-secondary)]">
                            {metric.label}
                          </dt>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                {/* Compact Stack Pills */}
                <div className="mt-4 border-t border-[var(--border-divider)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {profile.coreStackPills.map((pill) => (
                      <span
                        key={pill}
                        translate="no"
                        className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SECTION 2 — SHIPPED LIVE AI PRODUCTS SHOWCASE */}
        <LiveProductsSection />

        {/* SECTION 3 — OPEN SOURCE & ENGINEERING TOOLS */}
        <ProjectsSection />

        {/* SECTION 4 — REPRESENTATIVE ENGINEERING ARCHITECTURE */}
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="scroll-mt-24 pt-14 sm:pt-18"
        >
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
            <div>
              <h2
                id="case-studies-heading"
                className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[28px]"
              >
                代表性工程实践
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
                临床 AI Agent 编排、多端动态权限与高可靠异步链路的真实生产落地复盘。
              </p>
            </div>

            <div className="mt-6 space-y-6">
              {caseStudies.map((study) => (
                <article
                  key={study.id}
                  className="bento-card overflow-hidden"
                >
                  <CaseStudyDiagram studyId={study.id} />

                  <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
                    <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-[var(--border-divider)] lg:pr-7">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-blue)]">
                          {study.domain}
                        </span>
                        <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)]">
                          {study.title}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
                          {study.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                        {study.keywords.map((keyword) => (
                          <span key={keyword} className="studio-pill">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4 lg:col-span-7">
                      <div>
                        <h4 className="text-xs font-semibold text-[var(--ink-muted)]">
                          业务背景与挑战
                        </h4>
                        <p className="mt-1.5 text-[14.5px] leading-[1.74] text-[var(--ink-primary)]">
                          {study.challenge}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-[var(--ink-muted)]">
                          关键方案与治理机制
                        </h4>
                        <ul className="mt-2 space-y-2 text-[14.5px] leading-[1.74] text-[var(--ink-primary)]">
                          {study.architecture.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                className="mt-[10px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]"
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

        {/* SECTION 5A — TECH STACK BENTO MATRIX */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-24 pt-14 sm:pt-18"
        >
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
            <div>
              <h2
                id="skills-heading"
                className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[28px]"
              >
                技术栈与工程能力
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
                长期生产环境沉淀的后端核心栈、数据中间件与 AI 工程交付体系。
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {skillGroups.map((group) => {
                const badgeStyle = getDomainBadgeStyle(group.id);
                return (
                  <div key={group.id} className="bento-card p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                          style={{
                            backgroundColor: badgeStyle.bg,
                            borderColor: badgeStyle.border,
                          }}
                        >
                          <SkillDomainIcon id={group.id} />
                        </span>
                        <div>
                          <h3 className="text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                            {group.title}
                          </h3>
                          <p
                            translate="no"
                            className="font-mono text-[11px] text-[var(--ink-muted)]"
                          >
                            {group.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="studio-pill">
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

        {/* SECTION 5B — EXPERIENCE TIMELINE & EDUCATION */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-24 pt-14 sm:pt-18"
        >
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="experience-heading"
                  className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[28px]"
                >
                  工作经历与教育背景
                </h2>
                <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
                  2018 – 2026 · 深耕杭州医疗健康、金融科技与安全运维核心后端系统。
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                2018.08 – 2026
              </span>
            </div>

            <div className="bento-card mt-6 p-6 sm:p-8">
              <ol className="relative before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-[var(--border-subtle)]">
                {experiences.map((item, index) => (
                  <li
                    key={item.id}
                    className={`relative pl-8 sm:pl-9 ${
                      index === 0 ? "pt-0.5 pb-7" : "py-7"
                    } ${
                      index < experiences.length - 1
                        ? "border-b border-[var(--border-divider)]"
                        : "pb-1"
                    }`}
                  >
                    {item.current ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 left-0 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)]"
                      >
                        <span className="live-pulse h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute top-8.5 left-[3px] h-2.5 w-2.5 rounded-full border-2 border-[var(--border-hover)] bg-[var(--bg-surface)]"
                      />
                    )}

                    <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                            {item.company}
                          </h3>
                          <span className="text-xs text-[var(--ink-muted)]">
                            {item.location}
                          </span>
                          {item.current ? (
                            <span className="inline-flex items-center rounded-full border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-emerald)]">
                              在职
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-[13.5px] font-medium text-[var(--accent-blue)]">
                          {item.role}
                        </p>
                      </div>
                      <time className="shrink-0 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                        {item.period}
                      </time>
                    </div>

                    <ul className="mt-3 max-w-[74ch] space-y-1.5 text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5"
                        >
                          <span
                            className="mt-[10px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)] opacity-60"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              {/* Education footer strip */}
              <div className="bento-inset mt-7 flex flex-col justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                    教育背景
                  </span>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {education.school}
                  </span>
                  <span className="text-sm text-[var(--ink-secondary)]">
                    {education.degree} · {education.major}
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                  {education.period}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5C — FIELD NOTES */}
        <section
          id="notes"
          aria-labelledby="notes-heading"
          className="scroll-mt-24 pt-14 sm:pt-18"
        >
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
            <div>
              <h2
                id="notes-heading"
                className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[28px]"
              >
                工程笔记
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
                关于 Outbox 异步治理、医疗 ReAct Agent 与双库 SQL 核查的深度设计复盘。
              </p>
            </div>

            <div className="bento-card mt-6 divide-y divide-[var(--border-divider)] overflow-hidden">
              {notes.map((note) => (
                <Link
                  key={note.slug}
                  href={`/notes/${note.slug}/`}
                  className="group block px-5 py-6 transition-[background-color] duration-150 hover:bg-[var(--bg-surface-hover)]/65 sm:px-7 sm:py-7"
                >
                  <article className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                        <time dateTime={note.publishedAt}>
                          {formatIsoDate(note.publishedAt)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>约 {note.readingMinutes} 分钟阅读</span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] transition-colors duration-150 group-hover:text-[var(--accent-blue)] sm:text-[19px]">
                        {note.title}
                      </h3>

                      <p className="mt-2 max-w-[66ch] text-[14.5px] leading-[1.72] text-[var(--ink-secondary)]">
                        {note.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-3 md:items-end md:pt-1">
                      <div className="flex flex-wrap gap-1.5 md:justify-end">
                        {note.tags.map((tag) => (
                          <span
                            key={tag}
                            translate="no"
                            className="studio-pill"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)]">
                        <span>阅读全文</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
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
