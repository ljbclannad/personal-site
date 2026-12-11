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

/**
 * Rational Swiss-grid × Bauhaus geometric × software-engineering blueprint backdrop
 * for the Hero section. Pure crisp SVG + CSS theme variables (Light & Dark harmonized).
 */
export function HeroBlueprintBg() {
  const rulerTicksTop = Array.from({ length: 29 }, (_, idx) => (idx + 1) * 48);
  const crosshairs: Array<[number, number]> = [
    [144, 144],
    [144, 432],
    [384, 96],
    [576, 96],
    [768, 96],
    [960, 144],
    [1152, 96],
    [1296, 144],
    [768, 480],
    [960, 480],
    [1296, 480],
  ];

  return (
    <div
      aria-hidden="true"
      className="hero-blueprint-surface pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 580"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        {/* Inner architectural drafting frame */}
        <rect
          x="24"
          y="20"
          width="1392"
          height="540"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
        />

        {/* Stepped pixel corner registration marks ┌ ┐ └ ┘ */}
        <g stroke="var(--geo-line-strong)" strokeWidth="1.5" shapeRendering="crispEdges">
          <path d="M 16 32 V 14 H 34" />
          <path d="M 1406 14 H 1424 V 32" />
          <path d="M 16 548 V 566 H 34" />
          <path d="M 1406 566 H 1424 V 548" />
        </g>

        {/* Top & bottom precision ruler tick marks */}
        <g stroke="var(--geo-line-soft)" strokeWidth="1" shapeRendering="crispEdges">
          {rulerTicksTop.map((x) => {
            const major = x % 192 === 0;
            return (
              <g key={x}>
                <line x1={x} y1={20} x2={x} y2={major ? 32 : 26} />
                <line x1={x} y1={560} x2={x} y2={major ? 548 : 554} />
              </g>
            );
          })}
        </g>

        {/* 1) Right-edge architectural Semi-Circle & Concentric Arcs (半圆 / 同心圆弧) */}
        <g>
          {/* Subtle translucent semi-circle fill wash */}
          <path
            d="M 1440 18 A 272 272 0 0 0 1440 562 Z"
            fill="var(--geo-fill-primary)"
          />
          {/* Secondary inner quarter/semi wash */}
          <path
            d="M 1440 120 A 170 170 0 0 0 1440 460 Z"
            fill="var(--geo-fill-warm)"
          />
          {/* Outer dashed concentric arc */}
          <circle
            cx="1440"
            cy="290"
            r="356"
            stroke="var(--geo-line-soft)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          {/* Primary crisp architectural semi-circle stroke */}
          <circle
            cx="1440"
            cy="290"
            r="272"
            stroke="var(--geo-line-strong)"
            strokeWidth="1.5"
          />
          {/* Inner precision arc */}
          <circle
            cx="1440"
            cy="290"
            r="170"
            stroke="var(--geo-line-soft)"
            strokeWidth="1.2"
          />
          {/* Radial construction lines & 45-degree tangent ray */}
          <line
            x1="1064"
            y1="290"
            x2="1440"
            y2="290"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <line
            x1="1440"
            y1="290"
            x2="1192"
            y2="42"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
          />
          {/* Pixel intersection node on arc */}
          <rect
            x="1245"
            y="95"
            width="6"
            height="6"
            fill="var(--accent-primary)"
            opacity="0.72"
            shapeRendering="crispEdges"
          />
          <rect
            x="1165"
            y="287"
            width="6"
            height="6"
            fill="var(--accent-warm)"
            opacity="0.7"
            shapeRendering="crispEdges"
          />
        </g>

        {/* 2) Top-left concentric quarter-arcs & coordinate origin (左上角同心圆弧) */}
        <g>
          <path
            d="M 0 0 L 184 0 A 184 184 0 0 1 0 184 Z"
            fill="var(--geo-fill-warm)"
          />
          <circle
            cx="0"
            cy="0"
            r="184"
            stroke="var(--geo-line-strong)"
            strokeWidth="1.25"
            opacity="0.7"
          />
          <circle
            cx="0"
            cy="0"
            r="248"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
            strokeDasharray="5 5"
          />
          {/* Diagonal radius ray */}
          <line
            x1="0"
            y1="0"
            x2="176"
            y2="176"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
          />
          <rect
            x="127"
            y="127"
            width="5"
            height="5"
            fill="var(--accent-primary)"
            opacity="0.65"
            shapeRendering="crispEdges"
          />
        </g>

        {/* 3) Lower-left Bauhaus Semi-Circle Arch rising from baseline (底部半圆拱) */}
        <g>
          <path
            d="M 110 580 A 210 210 0 0 1 530 580 Z"
            fill="var(--geo-fill-primary)"
          />
          <path
            d="M 110 580 A 210 210 0 0 1 530 580"
            stroke="var(--geo-line-strong)"
            strokeWidth="1.25"
            opacity="0.65"
          />
          <path
            d="M 64 580 A 256 256 0 0 1 576 580"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
            strokeDasharray="5 5"
          />
          <path
            d="M 192 580 A 128 128 0 0 1 448 580"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
          />
          {/* Center axis + apex vertex square */}
          <line
            x1="320"
            y1="324"
            x2="320"
            y2="580"
            stroke="var(--geo-line-soft)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <rect
            x="317"
            y="367"
            width="6"
            height="6"
            fill="var(--accent-primary)"
            opacity="0.6"
            shapeRendering="crispEdges"
          />
        </g>

        {/* 4) Orthogonal Manhattan state-graph / circuit connectors along outer rails */}
        <g stroke="var(--geo-line-strong)" strokeWidth="1.2" opacity="0.58" shapeRendering="crispEdges">
          {/* Upper-right stepped circuit trace */}
          <path d="M 1018 52 H 1124 V 98 H 1248" />
          {/* Lower-right stepped state-machine trace */}
          <path d="M 1084 522 H 1218 V 478 H 1344" />
          {/* Lower-left stepped rail */}
          <path d="M 48 486 V 530 H 158" />
        </g>
        <g shapeRendering="crispEdges">
          <rect x="1014" y="49" width="6" height="6" fill="var(--geo-line-strong)" opacity="0.65" />
          <rect x="1121" y="95" width="6" height="6" fill="var(--accent-warm)" opacity="0.72" />
          <rect x="1081" y="519" width="6" height="6" fill="var(--accent-primary)" opacity="0.72" />
          <rect x="1341" y="475" width="6" height="6" fill="var(--geo-line-strong)" opacity="0.65" />
          <rect x="45" y="483" width="6" height="6" fill="var(--accent-primary)" opacity="0.6" />
          <rect x="155" y="527" width="6" height="6" fill="var(--geo-line-strong)" opacity="0.55" />
        </g>

        {/* 5) Precision Cartesian crosshairs (+) on major intersections */}
        <g stroke="var(--geo-line-strong)" strokeWidth="1" opacity="0.45" shapeRendering="crispEdges">
          {crosshairs.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
              <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
            </g>
          ))}
        </g>

        {/* 6) Rational math & programming language annotations (low-opacity drafting marks) */}
        <g
          fill="var(--geo-ink-muted)"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.04em",
          }}
        >
          {/* Top-left coordinate origin */}
          <text x="42" y="46">x:00 y:00</text>
          <text x="152" y="64" fontSize="13">λ</text>
          <text x="42" y="210">0x08</text>

          {/* Upper drafting rail */}
          <text x="590" y="50">{"{}"}</text>
          <text x="780" y="50">::</text>
          <text x="932" y="50">O(log n)</text>
          <text x="1136" y="88">π/2</text>

          {/* Right geometric arc intersections */}
          <text x="1262" y="92">ReAct(s, a)</text>
          <text x="1296" y="282">Outbox&lt;T&gt;</text>
          <text x="1256" y="468">@Transactional</text>

          {/* Lower semi-circle & rail marks */}
          <text x="64" y="474">Σ</text>
          <text x="172" y="534">=&gt;</text>
          <text x="608" y="536">R = 210 · θ ∈ [0, π]</text>
        </g>
      </svg>

      {/* Soft edge fade into the paper/dark canvas below */}
      <div className="hero-blueprint-fade absolute inset-0" />
    </div>
  );
}

/**
 * Compact rational geometric drafting strip for Note Detail pages (/notes/[slug]/).
 */
export function NotesBlueprintBg() {
  const ticks = Array.from({ length: 23 }, (_, idx) => (idx + 1) * 60);

  return (
    <div
      aria-hidden="true"
      className="notes-blueprint-surface pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        {/* Top ruler ticks */}
        <g stroke="var(--geo-line-soft)" strokeWidth="1" shapeRendering="crispEdges">
          {ticks.map((x) => (
            <line key={x} x1={x} y1={0} x2={x} y2={x % 180 === 0 ? 12 : 6} />
          ))}
        </g>

        {/* Left baseline semi-circle */}
        <path
          d="M 40 160 A 136 136 0 0 1 312 160 Z"
          fill="var(--geo-fill-primary)"
        />
        <path
          d="M 40 160 A 136 136 0 0 1 312 160"
          stroke="var(--geo-line-strong)"
          strokeWidth="1.25"
          opacity="0.7"
        />
        <path
          d="M 8 160 A 168 168 0 0 1 344 160"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
          strokeDasharray="5 5"
        />

        {/* Right top-edge concentric semi-circle */}
        <path
          d="M 1144 0 A 148 148 0 0 0 1440 0 Z"
          fill="var(--geo-fill-warm)"
        />
        <path
          d="M 1144 0 A 148 148 0 0 0 1440 0"
          stroke="var(--geo-line-strong)"
          strokeWidth="1.25"
          opacity="0.7"
        />
        <path
          d="M 1196 0 A 96 96 0 0 0 1388 0"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
        />

        {/* Center horizontal coordinate axis + orthogonal tick nodes */}
        <line
          x1="360"
          y1="72"
          x2="1080"
          y2="72"
          stroke="var(--geo-line-soft)"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
        <rect
          x="357"
          y="69"
          width="6"
          height="6"
          fill="var(--accent-primary)"
          opacity="0.65"
          shapeRendering="crispEdges"
        />
        <rect
          x="1077"
          y="69"
          width="6"
          height="6"
          fill="var(--accent-warm)"
          opacity="0.65"
          shapeRendering="crispEdges"
        />

        {/* Drafting symbols */}
        <g
          fill="var(--geo-ink-muted)"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10.5px",
            fontWeight: 500,
            letterSpacing: "0.04em",
          }}
        >
          <text x="54" y="42">§ ARCH.NOTE</text>
          <text x="292" y="54">λ</text>
          <text x="706" y="56">{"{ :: }"}</text>
          <text x="1096" y="76">π/2</text>
          <text x="1340" y="132">0x08</text>
        </g>
      </svg>
    </div>
  );
}

/** Small geometric half-circle drafting glyph for outer xl section margins */
function GeoHalfCircle({
  className = "h-8 w-14",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 56 32"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d="M 8 28 A 20 20 0 0 1 48 28 Z" fill="var(--geo-fill-primary)" />
      <path d="M 8 28 A 20 20 0 0 1 48 28" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M 2 28 A 26 26 0 0 1 54 28"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      <line x1="2" y1="28" x2="54" y2="28" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <rect x="26.5" y="6.5" width="3" height="3" fill="currentColor" shapeRendering="crispEdges" />
    </svg>
  );
}

/** Small quarter-arc & orthogonal coordinate bracket glyph */
function GeoQuarterArc({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M 6 34 V 6 H 34" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path d="M 6 30 A 24 24 0 0 0 30 6" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M 6 20 A 14 14 0 0 0 20 6"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.6"
      />
      <rect x="4.5" y="4.5" width="3" height="3" fill="currentColor" shapeRendering="crispEdges" />
    </svg>
  );
}

/** Crisp Cartesian crosshair (+) glyph */
function GeoCrosshair({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1.25" />
      <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.25" />
      <rect x="7" y="7" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function MarginPixelAccents({
  variant = "paper",
}: {
  variant?: "paper" | "linen";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block"
    >
      {variant === "paper" ? (
        <>
          <GeoQuarterArc className="geo-breathe absolute top-14 left-5 h-10 w-10 text-[var(--accent-primary)] opacity-40" />
          <span
            translate="no"
            className="absolute top-28 left-6 font-mono text-[11px] font-medium text-[var(--geo-ink-muted)]"
          >
            {"{ }"}
          </span>

          <GeoHalfCircle className="absolute top-24 right-4 h-8 w-14 text-[var(--accent-primary)] opacity-45" />
          <span
            translate="no"
            className="absolute top-36 right-7 font-mono text-[11px] font-medium text-[var(--geo-ink-muted)]"
          >
            λ · ::
          </span>

          <GeoCrosshair className="geo-breathe-slow absolute right-8 bottom-16 h-4 w-4 text-[var(--accent-warm)] opacity-45" />
        </>
      ) : (
        <>
          <GeoHalfCircle
            flip
            className="absolute top-16 left-4 h-8 w-14 text-[var(--accent-warm)] opacity-42"
          />
          <span
            translate="no"
            className="absolute top-28 left-6 font-mono text-[11px] font-medium text-[var(--geo-ink-muted)]"
          >
            Σ · =&gt;
          </span>

          <GeoCrosshair className="geo-breathe absolute top-20 right-7 h-4 w-4 text-[var(--accent-primary)] opacity-48" />
          <GeoQuarterArc className="geo-breathe-slow absolute right-5 bottom-16 h-10 w-10 rotate-180 text-[var(--accent-primary)] opacity-38" />
        </>
      )}
    </div>
  );
}
