import type { ReactNode } from "react";

export function PixelChapterDivider({
  label,
}: {
  label?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full border-y-2 border-[var(--border-strong)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto flex max-w-[1060px] items-center justify-between px-4 py-1.5 sm:px-8">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 bg-[var(--accent-primary)]" />
          <span className="h-1.5 w-3 bg-[var(--border-strong)] opacity-35" />
          <span className="h-1.5 w-1.5 bg-[var(--accent-warm)]" />
        </div>

        {label ? (
          <span className="font-[family-name:var(--font-pixel)] text-[10px] tracking-widest text-[var(--ink-secondary)]">
            {label}
          </span>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-[var(--border-strong)] opacity-30" />
            <span className="h-2 w-2 bg-[var(--accent-primary)]" />
            <span className="h-1.5 w-1.5 bg-[var(--border-strong)] opacity-30" />
          </div>
        )}

        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 bg-[var(--accent-warm)]" />
          <span className="h-1.5 w-3 bg-[var(--border-strong)] opacity-35" />
          <span className="h-1.5 w-1.5 bg-[var(--accent-primary)]" />
        </div>
      </div>
    </div>
  );
}

/** Syntax-tinted monospace line helper for code-first engineering backdrops */
function CodeLine({
  num,
  children,
}: {
  num: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-3 whitespace-pre leading-[1.68]">
      <span className="w-5 shrink-0 select-none text-right tabular-nums text-[var(--code-bg-gutter)]">
        {num}
      </span>
      <span>{children}</span>
    </div>
  );
}

function Kw({ children }: { children: ReactNode }) {
  return <span className="text-[var(--code-bg-keyword)]">{children}</span>;
}

function Ty({ children }: { children: ReactNode }) {
  return <span className="text-[var(--code-bg-type)]">{children}</span>;
}

function Ann({ children }: { children: ReactNode }) {
  return <span className="text-[var(--code-bg-accent)]">{children}</span>;
}

function Cmt({ children }: { children: ReactNode }) {
  return <span className="text-[var(--code-bg-comment)]">{children}</span>;
}

/**
 * Code-first Software Engineering Hero backdrop (~70% authentic Java 21 / Spring Boot /
 * ReAct Agent / SQL code layers + ~30% restrained geometric edge arcs & crosshairs).
 */
export function HeroBlueprintBg() {
  const gutterNumbers = Array.from({ length: 14 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );
  const crosshairs: Array<[number, number]> = [
    [28, 28],
    [720, 28],
    [1412, 28],
    [28, 552],
    [720, 552],
    [1412, 552],
  ];

  return (
    <div
      aria-hidden="true"
      className="hero-blueprint-surface pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* Layer 1 (~30%): Restrained far-edge geometric quarter-arcs & drafting crosshairs */}
      <svg
        viewBox="0 0 1440 580"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        {/* Subtle vertical centerline divider */}
        <line
          x1="720"
          y1="28"
          x2="720"
          y2="552"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Far top-right restrained concentric quarter-arc */}
        <g>
          <path
            d="M 1440 0 L 1280 0 A 160 160 0 0 0 1440 160 Z"
            fill="var(--geo-fill-primary)"
          />
          <circle
            cx="1440"
            cy="0"
            r="160"
            stroke="var(--geo-line-strong)"
            strokeWidth="1.25"
          />
          <circle
            cx="1440"
            cy="0"
            r="204"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
            strokeDasharray="5 5"
          />
        </g>

        {/* Far bottom-left restrained concentric quarter-arc */}
        <g>
          <path
            d="M 0 580 L 0 436 A 144 144 0 0 1 144 580 Z"
            fill="var(--geo-fill-warm)"
          />
          <circle
            cx="0"
            cy="580"
            r="144"
            stroke="var(--geo-line-strong)"
            strokeWidth="1.2"
          />
          <circle
            cx="0"
            cy="580"
            r="186"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
        </g>

        {/* Subtle lower-right semi-arc accent behind code block */}
        <path
          d="M 1160 580 A 140 140 0 0 1 1440 580"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
          strokeDasharray="4 5"
        />

        {/* Minimal corner & center-rail + crosshairs */}
        <g stroke="var(--geo-line-strong)" strokeWidth="1" shapeRendering="crispEdges">
          {crosshairs.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
              <line x1={x} y1={y - 6} x2={x} y2={y + 6} />
            </g>
          ))}
        </g>
      </svg>

      {/* Layer 2 (~70%): Authentic Java 21 / Spring Boot / ReAct Agent / SQL Code Layers */}
      <div
        translate="no"
        className="absolute inset-0 font-mono text-[11.5px] text-[var(--code-bg-base)] sm:text-[12.5px]"
      >
        {/* Left-edge faint IDE line-number gutter on xl+ screens */}
        <div className="absolute top-6 bottom-6 left-3 hidden flex-col justify-between border-r border-[var(--geo-line-soft)] pr-2.5 text-[10.5px] tabular-nums text-[var(--code-bg-gutter)] xl:flex">
          {gutterNumbers.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>

        {/* Top-Left / Left Hero Code Block: Spring Boot Outbox State Machine */}
        <div className="absolute top-3.5 left-4 sm:top-4 sm:left-8 xl:left-12">
          <CodeLine num="01">
            <Ann>@Transactional</Ann>(rollbackFor = <Ty>Exception</Ty>.class)
          </CodeLine>
          <CodeLine num="02">
            <Kw>public</Kw> <Ty>DispatchResult</Ty> dispatch(<Ty>OutboxEvent</Ty> evt) {"{"}
          </CodeLine>
          <CodeLine num="03">
            {"  "}
            <Kw>return</Kw> stateMachine.claim(evt.id(), evt.version())
          </CodeLine>
          <CodeLine num="04">
            {"      "}.map(executor::<Ann>runIdempotent</Ann>)
          </CodeLine>
          <CodeLine num="05">
            {"      "}.orElseGet(<Ty>DispatchResult</Ty>::alreadyHandled);
          </CodeLine>
          <CodeLine num="06">{"}"}</CodeLine>
        </div>

        {/* Right / Lower-Right Hero Code Block: Java 21 ReAct Agent + HITL Loop */}
        <div className="absolute right-4 bottom-3 hidden text-[11.5px] leading-[1.48] sm:right-6 lg:block xl:right-8">
          <CodeLine num="07">
            <Kw>record</Kw> <Ty>AgentStep</Ty>(<Ty>Intent</Ty> route,{" "}
            <Ty>MemorySnapshot</Ty> ctx, <Ty>ToolCall</Ty> tool) {"{}"}
          </CodeLine>
          <CodeLine num="08" />
          <CodeLine num="09">
            <Kw>while</Kw> (loop.hasNext() &amp;&amp; !budget.exceeded()) {"{"}
          </CodeLine>
          <CodeLine num="10">
            {"  "}
            <Kw>var</Kw> obs = toolRegistry.invoke(step.tool());
          </CodeLine>
          <CodeLine num="11">
            {"  "}
            <Kw>if</Kw> (obs.requiresApproval()) <Kw>return</Kw>{" "}
            <Ann>suspendForHitl</Ann>(loop.state());
          </CodeLine>
          <CodeLine num="12">{"}"}</CodeLine>
        </div>

        {/* Upper-Right Secondary Code Snippet (visible on xl+ above right dossier) */}
        <div className="absolute top-5 right-10 hidden xl:block">
          <CodeLine num="01">
            <Ann>@Bean</Ann> <Kw>public</Kw> <Ty>PermissionSnapshot</Ty> rbacCache() {"{"}
          </CodeLine>
          <CodeLine num="02">
            {"  "}
            <Kw>return</Kw> <Ty>RedisSnapshot</Ty>.versioned(org, dept, post);
          </CodeLine>
          <CodeLine num="03">{"}"}</CodeLine>
        </div>

        {/* Bottom-Left SQL Compatibility & Eval Watermark Strip */}
        <div className="absolute bottom-3 left-4 sm:bottom-3.5 sm:left-8 xl:left-12">
          <CodeLine num="13">
            <Cmt>
              -- sql-verify: mysql &lt;-&gt; yashan | SELECT count(*) FROM outbox_event WHERE status = &apos;PENDING&apos;
            </Cmt>
          </CodeLine>
          <div className="hidden sm:block">
            <CodeLine num="14">
              <Cmt>
                -- eval::regression | passRate &gt;= 0.98 &amp;&amp; p95LatencyMs &lt; 1200
              </Cmt>
            </CodeLine>
          </div>
        </div>

        {/* Oversized subtle code syntax watermarks ({ } </> ::) */}
        <span className="absolute top-[22%] left-[49%] hidden text-6xl font-light text-[var(--code-bg-brace)] lg:block">
          {"{"}
        </span>
        <span className="absolute right-[6%] top-[36%] hidden text-6xl font-light text-[var(--code-bg-brace)] xl:block">
          {"}"}
        </span>
        <span className="absolute bottom-[16%] left-[45%] hidden text-4xl font-light tracking-tight text-[var(--code-bg-brace)] lg:block">
          &lt;/&gt;
        </span>
        <span className="absolute top-[10%] left-[44%] hidden text-3xl font-light text-[var(--code-bg-brace)] md:block">
          ::
        </span>
      </div>

      {/* Gentle readability veil behind foreground Hero headline & bio */}
      <div className="hero-code-readability absolute inset-0" />
      <div className="hero-blueprint-fade absolute inset-0" />
    </div>
  );
}

/**
 * Code-forward engineering header strip for Note Detail pages (/notes/[slug]/).
 */
export function NotesBlueprintBg() {
  return (
    <div
      aria-hidden="true"
      className="notes-blueprint-surface pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* Restrained single edge arc (~30%) */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M 1440 0 L 1300 0 A 140 140 0 0 0 1440 140 Z"
          fill="var(--geo-fill-primary)"
        />
        <circle
          cx="1440"
          cy="0"
          r="140"
          stroke="var(--geo-line-strong)"
          strokeWidth="1.2"
        />
        <circle
          cx="1440"
          cy="0"
          r="176"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
        <g stroke="var(--geo-line-strong)" strokeWidth="1" shapeRendering="crispEdges">
          <line x1="26" y1="22" x2="38" y2="22" />
          <line x1="32" y1="16" x2="32" y2="28" />
          <line x1="714" y1="22" x2="726" y2="22" />
          <line x1="720" y1="16" x2="720" y2="28" />
        </g>
      </svg>

      {/* Code-forward syntax watermark lines (~70%) */}
      <div
        translate="no"
        className="absolute inset-0 font-mono text-[11.5px] text-[var(--code-bg-base)]"
      >
        <div className="absolute top-3 left-5 sm:left-10">
          <CodeLine num="01">
            <Ann>@Service</Ann> <Cmt>{"// engineering-field-note"}</Cmt>
          </CodeLine>
          <CodeLine num="02">
            <Kw>record</Kw> <Ty>ActionLease</Ty>(<Kw>long</Kw> id,{" "}
            <Ty>Instant</Ty> leaseUntil, <Kw>int</Kw> version) {"{}"}
          </CodeLine>
          <CodeLine num="03">
            <Cmt>-- outbox::claim | idempotency_key + exponential backoff</Cmt>
          </CodeLine>
        </div>

        <div className="absolute top-3 right-8 hidden md:block">
          <CodeLine num="04">
            <Ty>SqlVerify</Ty>.diff(<Ann>MYSQL_8</Ann>, <Ann>YASHAN_DB</Ann>);
          </CodeLine>
          <CodeLine num="05">
            <Ty>EvalSuite</Ty>.assertPass(promptVersion, <Kw>0.98</Kw>);
          </CodeLine>
          <CodeLine num="06">
            <Cmt>{"/* ReAct -> HITL -> Resume */"}</Cmt>
          </CodeLine>
        </div>

        <span className="absolute top-4 left-[48%] hidden text-4xl font-light text-[var(--code-bg-brace)] sm:block">
          {"{ :: }"}
        </span>
      </div>
    </div>
  );
}

/** Small restrained half-circle accent used sparingly beside code cues */
function SubtleHalfCircle({ className = "h-6 w-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 26"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M 6 23 A 18 18 0 0 1 42 23" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M 2 23 A 22 22 0 0 1 46 23"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      <line x1="2" y1="23" x2="46" y2="23" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

/** Subtle stepped corner bracket accent */
function SubtleCornerBracket({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <path d="M 4 18 V 4 H 18" stroke="currentColor" strokeWidth="1.2" />
      <rect x="3" y="3" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

export type MarginSectionKey =
  | "projects"
  | "case-studies"
  | "skills"
  | "experience"
  | "notes";

const sectionMarginCopy: Record<
  MarginSectionKey,
  {
    comment: string;
    lines: string[];
    leftTokens: string[];
    rightTop: string[];
    rightBottom: string;
    withArc?: boolean;
  }
> = {
  projects: {
    comment: "// open-source",
    lines: ["01", "02", "03", "04"],
    leftTokens: ["@Service", "Outbox<T>", "git log --oneline"],
    rightTop: ["{ }", "::", "@Bean"],
    rightBottom: "HTTP 200",
    withArc: true,
  },
  "case-studies": {
    comment: "// architecture",
    lines: ["05", "06", "07", "08"],
    leftTokens: ["record", "CompletableFuture<>", "SELECT ..."],
    rightTop: ["ReAct::step", "Eval::score", "=>"],
    rightBottom: "0x08",
  },
  skills: {
    comment: "// tech-stack",
    lines: ["09", "10", "11", "12"],
    leftTokens: ["@Bean", "Spring AI", "Redis::get"],
    rightTop: ["{ }", "=>", "HTTP 200"],
    rightBottom: "JVM 21",
    withArc: true,
  },
  experience: {
    comment: "// timeline",
    lines: ["13", "14", "15", "16"],
    leftTokens: ["@Transactional", "Outbox<T>", "git log --oneline"],
    rightTop: ["0x08", "::", "ReAct::step"],
    rightBottom: "2018..2026",
    withArc: true,
  },
  notes: {
    comment: "// notes",
    lines: ["17", "18", "19", "20"],
    leftTokens: ["SELECT ...", "record", "Eval::score"],
    rightTop: ["{ }", "=>", "::"],
    rightBottom: "EOF",
  },
};

export function MarginPixelAccents({
  variant = "paper",
  section,
}: {
  variant?: "paper" | "linen";
  section?: MarginSectionKey;
}) {
  const key: MarginSectionKey =
    section ?? (variant === "paper" ? "projects" : "case-studies");
  const copy = sectionMarginCopy[key];

  return (
    <div
      aria-hidden="true"
      translate="no"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden font-mono xl:block"
    >
      {/* Left IDE Gutter + Section Code Comments & Tokens */}
      <div className="absolute top-12 left-4 flex flex-col gap-2 text-[11px] leading-relaxed">
        <span className="text-[var(--code-bg-comment)]">{copy.comment}</span>
        <div className="flex gap-2.5 border-l border-[var(--geo-line-soft)] pl-2.5">
          <div className="flex flex-col tabular-nums text-[var(--code-bg-gutter)]">
            {copy.lines.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
          <div className="flex flex-col text-[var(--code-bg-base)]">
            {copy.leftTokens.map((tok) => (
              <span key={tok} className="truncate max-w-[118px]">
                {tok}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Syntax Pairs + Restrained Single Geometric Accent */}
      <div className="absolute top-14 right-5 flex flex-col items-end gap-1.5 text-[11px]">
        {copy.rightTop.map((sym, idx) => (
          <span
            key={sym}
            className={
              idx === 0
                ? "text-[var(--code-bg-keyword)]"
                : "text-[var(--code-bg-base)]"
            }
          >
            {sym}
          </span>
        ))}
        {copy.withArc ? (
          <SubtleHalfCircle className="geo-breathe mt-2 h-6 w-11 text-[var(--geo-line-strong)]" />
        ) : (
          <SubtleCornerBracket className="geo-breathe-slow mt-2 h-5 w-5 text-[var(--geo-line-strong)]" />
        )}
      </div>

      <span className="absolute right-5 bottom-12 text-[10.5px] tracking-wider text-[var(--code-bg-gutter)]">
        {copy.rightBottom}
      </span>
    </div>
  );
}
