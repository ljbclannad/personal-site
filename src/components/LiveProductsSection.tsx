import { liveProducts, type LiveProductItem } from "@/data/projects";
import {
  ArrowUpRightIcon,
  RadarIcon,
  ShieldCheckIcon,
  SlidersIcon,
} from "@/components/StudioIcons";

function EvalLensPreview() {
  const runs = [
    { version: "v1.0", score: 78.4, width: "78%", tone: "muted" as const },
    { version: "v1.1", score: 86.2, width: "86%", tone: "blue-soft" as const },
    { version: "v1.2", score: 94.5, width: "94.5%", tone: "blue" as const },
  ];

  return (
    <div
      aria-hidden="true"
      className="bento-inset relative overflow-hidden p-3.5"
    >
      {/* Mini window top bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-divider)] pb-2.5">
        <div className="flex items-center gap-2">
          <SlidersIcon className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
          <span
            translate="no"
            className="font-mono text-[11px] font-semibold text-[var(--ink-primary)]"
          >
            Eval Matrix · 20 × 3
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            translate="no"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-emerald-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-emerald)]"
          >
            绿→红 0
          </span>
          <span
            translate="no"
            className="inline-flex items-center rounded-full bg-[var(--accent-blue-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-blue)]"
          >
            Pareto ✓
          </span>
        </div>
      </div>

      {/* Multi-version score bars */}
      <div className="mt-3 space-y-2">
        {runs.map((run) => (
          <div key={run.version} className="flex items-center gap-2.5">
            <span
              translate="no"
              className="w-8 shrink-0 font-mono text-[11px] font-medium text-[var(--ink-muted)]"
            >
              {run.version}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--border-divider)]">
              <div
                className="h-full rounded-full"
                style={{
                  width: run.width,
                  backgroundColor:
                    run.tone === "blue"
                      ? "var(--accent-blue)"
                      : run.tone === "blue-soft"
                        ? "color-mix(in srgb, var(--accent-blue) 58%, transparent)"
                        : "var(--ink-muted)",
                }}
              />
            </div>
            <span
              translate="no"
              className={`w-11 shrink-0 text-right font-mono text-[11px] tabular-nums ${
                run.tone === "blue"
                  ? "font-semibold text-[var(--accent-blue)]"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              {run.score}%
            </span>
          </div>
        ))}
      </div>

      {/* Mini toolCalls trace diff strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-divider)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[10.5px]">
        <span translate="no" className="truncate text-[var(--ink-secondary)]">
          toolCalls:{" "}
          <span className="text-[var(--ink-primary)]">search_docs</span>
          <span className="text-[var(--accent-emerald)]"> (+4 红→绿)</span>
        </span>
        <span
          translate="no"
          className="shrink-0 text-[10px] text-[var(--ink-muted)]"
        >
          IndexedDB · 0ms net
        </span>
      </div>
    </div>
  );
}

function FathomPreview() {
  const feeds = [
    {
      source: "Anthropic Engineering",
      tag: "Agent",
      audit: "PASS",
    },
    {
      source: "Spring Blog · AI 1.0",
      tag: "Java 21",
      audit: "PASS",
    },
    {
      source: "Cloudflare Changelog",
      tag: "Workers",
      audit: "PASS",
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="bento-inset relative overflow-hidden p-3.5"
    >
      {/* Mini radar header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-divider)] pb-2.5">
        <div className="flex items-center gap-2">
          <RadarIcon className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          <span
            translate="no"
            className="font-mono text-[11px] font-semibold text-[var(--ink-primary)]"
          >
            Signal Radar
          </span>
        </div>
        <span
          translate="no"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-emerald-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--accent-emerald)]"
        >
          <span className="live-pulse inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
          54 / 54 Green
        </span>
      </div>

      {/* Signal rows */}
      <div className="mt-2.5 space-y-1.5">
        {feeds.map((feed) => (
          <div
            key={feed.source}
            className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-divider)] bg-[var(--bg-surface)] px-2.5 py-1.5"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]" />
              <span
                translate="no"
                className="truncate text-[11.5px] font-medium text-[var(--ink-primary)]"
              >
                {feed.source}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span
                translate="no"
                className="rounded-md bg-[var(--bg-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
              >
                {feed.tag}
              </span>
              <span
                translate="no"
                className="inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold text-[var(--accent-emerald)]"
              >
                <ShieldCheckIcon className="h-3 w-3" />
                {feed.audit}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom pipeline strip */}
      <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
        <span translate="no">SKILL.md Audit · pgvector</span>
        <span translate="no" className="text-[var(--accent-emerald)]">
          Daily Brief → 飞书 / Slack
        </span>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: LiveProductItem }) {
  const isBlue = product.accent === "blue";
  const accentColor = isBlue ? "var(--accent-blue)" : "var(--accent-emerald)";
  const accentSoft = isBlue
    ? "var(--accent-blue-soft)"
    : "var(--accent-emerald-soft)";
  const accentBorder = isBlue
    ? "var(--accent-blue-border)"
    : "var(--accent-emerald-border)";
  const glowColor = isBlue
    ? "rgba(59, 130, 246, 0.08)"
    : "rgba(16, 185, 129, 0.08)";

  return (
    <article
      className="bento-card-interactive relative flex flex-col justify-between overflow-hidden p-6 sm:p-7"
      style={{
        backgroundImage: `radial-gradient(ellipse 68% 42% at 92% 0%, ${glowColor}, transparent 72%)`,
      }}
    >
      <div>
        {/* Top live pill + tech tag */}
        <div className="flex flex-col items-start gap-2">
          <a
            href={product.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            translate="no"
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition-opacity duration-150 hover:opacity-85"
            style={{
              backgroundColor: accentSoft,
              borderColor: accentBorder,
              color: accentColor,
            }}
          >
            <span
              className="live-pulse inline-block h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
            <span>LIVE · {product.liveHost}</span>
          </a>

          <span
            translate="no"
            className="font-mono text-[11px] text-[var(--ink-muted)]"
          >
            {product.techTag}
          </span>
        </div>

        {/* Title */}
        <div className="mt-4">
          <h3 className="text-xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[22px]">
            <span translate="no">{product.name}</span>
            <span className="ml-2 text-base font-medium text-[var(--ink-secondary)]">
              {product.subtitle}
            </span>
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
            {product.summary}
          </p>
        </div>

        {/* Miniature visual product preview */}
        <div className="mt-5">
          {product.id === "eval-lens" ? (
            <EvalLensPreview />
          ) : (
            <FathomPreview />
          )}
        </div>

        {/* Highlights */}
        <ul className="mt-5 space-y-2.5 text-[14px] leading-[1.68] text-[var(--ink-primary)]">
          {product.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer tags + single live CTA */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-divider)] pt-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span key={tag} translate="no" className="studio-pill">
              {tag}
            </span>
          ))}
        </div>

        <a
          href={product.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`studio-btn shrink-0 px-4 py-2 text-[13px] font-semibold ${
            isBlue ? "studio-btn-blue" : "studio-btn-emerald"
          }`}
        >
          <span>{product.ctaLabel}</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export function LiveProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-24 pt-12 sm:pt-16"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2
              id="products-heading"
              className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[28px]"
            >
              在线 AI 工程产品
            </h2>
            <p className="mt-1.5 text-[15px] text-[var(--ink-secondary)]">
              AI 工程双产品闭环：从信号聚合到评测回归，均已上线持续运行。
            </p>
          </div>

          <div
            aria-label="双产品数据闭环"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-secondary)]"
          >
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-emerald)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]"
                aria-hidden="true"
              />
              <span translate="no">Fathom</span> 信号源
            </span>
            <span aria-hidden="true" className="text-[var(--ink-muted)]">
              ↔
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-blue)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)]"
                aria-hidden="true"
              />
              <span translate="no">eval-lens</span> 回归基准
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {liveProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
