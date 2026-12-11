interface DiagramNodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone?: "default" | "primary" | "warm" | "info";
  compact?: boolean;
}

function PixelNode({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = "default",
  compact = false,
}: DiagramNodeProps) {
  const fill =
    tone === "primary"
      ? "var(--diagram-node-accent-bg)"
      : tone === "warm"
        ? "var(--diagram-node-warm-bg)"
        : tone === "info"
          ? "var(--diagram-node-info-bg)"
          : "var(--diagram-node-bg)";
  const stroke =
    tone === "primary"
      ? "var(--accent-primary)"
      : tone === "warm"
        ? "var(--diagram-node-warm-stroke)"
        : tone === "info"
          ? "var(--diagram-node-info-stroke)"
          : "var(--diagram-node-border)";
  const dotFill =
    tone === "primary"
      ? "var(--accent-primary)"
      : tone === "warm"
        ? "var(--diagram-node-warm-stroke)"
        : tone === "info"
          ? "var(--diagram-node-info-stroke)"
          : "var(--diagram-line)";

  const cx = x + w / 2;
  const subY = y + (compact ? 17 : 20);
  const titleY = y + (compact ? 37 : 42);

  return (
    <g>
      {/* Subtle 1.5px pixel drop offset */}
      <rect
        x={x + 1.5}
        y={y + 1.5}
        width={w}
        height={h}
        fill="var(--diagram-node-shadow)"
        shapeRendering="crispEdges"
      />
      {/* Main pixel node with crisp 1px harmonized stroke */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={fill}
        stroke={stroke}
        strokeWidth="1"
        shapeRendering="crispEdges"
      />
      {/* Corner pixel accent */}
      <rect
        x={x + 4}
        y={y + 4}
        width="4"
        height="4"
        fill={dotFill}
        shapeRendering="crispEdges"
      />
      {/* Mono sub-label */}
      <text
        x={cx}
        y={subY}
        textAnchor="middle"
        fill={tone === "default" ? "var(--ink-secondary)" : stroke}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: compact ? "8.5px" : "9.5px",
          fontWeight: 600,
          letterSpacing: "0.04em",
        }}
      >
        {sub}
      </text>
      {/* Primary Chinese / mixed label */}
      <text
        x={cx}
        y={titleY}
        textAnchor="middle"
        fill="var(--ink-primary)"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: compact ? "11.5px" : "12.5px",
          fontWeight: 700,
        }}
      >
        {title}
      </text>
    </g>
  );
}

function PixelArrowRight({
  x1,
  x2,
  y,
  accent = false,
}: {
  x1: number;
  x2: number;
  y: number;
  accent?: boolean;
}) {
  const color = accent ? "var(--accent-primary)" : "var(--diagram-line)";
  return (
    <g shapeRendering="crispEdges">
      <rect x={x1} y={y - 1} width={Math.max(2, x2 - x1 - 5)} height="2" fill={color} />
      <rect x={x2 - 6} y={y - 3} width="2" height="6" fill={color} />
      <rect x={x2 - 4} y={y - 2} width="2" height="4" fill={color} />
      <rect x={x2 - 2} y={y - 1} width="2" height="2" fill={color} />
    </g>
  );
}

function PixelArrowLeft({
  x1,
  x2,
  y,
  accent = false,
}: {
  x1: number;
  x2: number;
  y: number;
  accent?: boolean;
}) {
  const color = accent ? "var(--accent-primary)" : "var(--diagram-line)";
  return (
    <g shapeRendering="crispEdges">
      <rect x={x1 + 5} y={y - 1} width={Math.max(2, x2 - x1 - 5)} height="2" fill={color} />
      <rect x={x1 + 4} y={y - 3} width="2" height="6" fill={color} />
      <rect x={x1 + 2} y={y - 2} width="2" height="4" fill={color} />
      <rect x={x1} y={y - 1} width="2" height="2" fill={color} />
    </g>
  );
}

function PixelArrowBidirectionalH({
  x1,
  x2,
  y,
}: {
  x1: number;
  x2: number;
  y: number;
}) {
  const color = "var(--accent-warm)";
  return (
    <g shapeRendering="crispEdges">
      <rect x={x1 + 5} y={y - 1} width={Math.max(2, x2 - x1 - 10)} height="2" fill={color} />
      {/* Left pixel head */}
      <rect x={x1 + 4} y={y - 3} width="2" height="6" fill={color} />
      <rect x={x1 + 2} y={y - 2} width="2" height="4" fill={color} />
      <rect x={x1} y={y - 1} width="2" height="2" fill={color} />
      {/* Right pixel head */}
      <rect x={x2 - 6} y={y - 3} width="2" height="6" fill={color} />
      <rect x={x2 - 4} y={y - 2} width="2" height="4" fill={color} />
      <rect x={x2 - 2} y={y - 1} width="2" height="2" fill={color} />
    </g>
  );
}

function PixelArrowDown({
  x,
  y1,
  y2,
  accent = false,
}: {
  x: number;
  y1: number;
  y2: number;
  accent?: boolean;
}) {
  const color = accent ? "var(--accent-primary)" : "var(--diagram-line)";
  return (
    <g shapeRendering="crispEdges">
      <rect x={x - 1} y={y1} width="2" height={Math.max(2, y2 - y1 - 5)} fill={color} />
      <rect x={x - 3} y={y2 - 6} width="6" height="2" fill={color} />
      <rect x={x - 2} y={y2 - 4} width="4" height="2" fill={color} />
      <rect x={x - 1} y={y2 - 2} width="2" height="2" fill={color} />
    </g>
  );
}

function PixelArrowBidirectionalV({
  x,
  y1,
  y2,
}: {
  x: number;
  y1: number;
  y2: number;
}) {
  const color = "var(--accent-warm)";
  return (
    <g shapeRendering="crispEdges">
      <rect x={x - 1} y={y1 + 5} width="2" height={Math.max(2, y2 - y1 - 10)} fill={color} />
      {/* Top head */}
      <rect x={x - 3} y={y1 + 4} width="6" height="2" fill={color} />
      <rect x={x - 2} y={y1 + 2} width="4" height="2" fill={color} />
      <rect x={x - 1} y={y1} width="2" height="2" fill={color} />
      {/* Bottom head */}
      <rect x={x - 3} y={y2 - 6} width="6" height="2" fill={color} />
      <rect x={x - 2} y={y2 - 4} width="4" height="2" fill={color} />
      <rect x={x - 1} y={y2 - 2} width="2" height="2" fill={color} />
    </g>
  );
}

function DoctorAgentDiagram() {
  const titleId = "diagram-doctor-agent-title";
  return (
    <div
      role="img"
      aria-labelledby={titleId}
      className="border-b border-[var(--border-subtle)] bg-[var(--diagram-bg)] px-3 py-3 sm:px-5 sm:py-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span
          id={titleId}
          translate="no"
          className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--ink-secondary)]"
        >
          FLOW.01 · REACT AGENT &amp; HITL PIPELINE
        </span>
        <span
          translate="no"
          className="hidden font-mono text-[10px] text-[var(--accent-primary)] sm:inline"
        >
          SPRING AI · GUARDRAIL
        </span>
      </div>

      {/* Desktop / Tablet horizontal flow */}
      <svg
        viewBox="0 0 940 86"
        className="hidden h-auto w-full sm:block"
        aria-hidden="true"
      >
        <PixelNode x={6} y={14} w={100} h={56} sub="INPUT" title="患者对话" />
        <PixelArrowRight x1={108} x2={130} y={42} />

        <PixelNode x={132} y={14} w={100} h={56} sub="ROUTER" title="两级路由" />
        <PixelArrowRight x1={234} x2={256} y={42} />

        <PixelNode
          x={258}
          y={14}
          w={132}
          h={56}
          sub="SNAPSHOT"
          title="画像/记忆快照"
          tone="info"
        />
        <PixelArrowRight x1={392} x2={414} y={42} accent />

        <PixelNode
          x={416}
          y={14}
          w={140}
          h={56}
          sub="ORCHESTRATE"
          title="ReAct 工具编排"
          tone="primary"
        />
        <PixelArrowBidirectionalH x1={558} x2={586} y={42} />

        <PixelNode
          x={588}
          y={14}
          w={136}
          h={56}
          sub="SUSPEND · RESUME"
          title="HITL 挂起恢复"
          tone="warm"
        />
        <PixelArrowRight x1={726} x2={748} y={42} accent />

        <PixelNode
          x={750}
          y={14}
          w={182}
          h={56}
          sub="CANARY · EVAL"
          title="灰度熔断 / Eval 评测"
          tone="primary"
        />
      </svg>

      {/* Mobile serpentine flow (zero clipping, readable text) */}
      <svg
        viewBox="0 0 340 226"
        className="block h-auto w-full sm:hidden"
        aria-hidden="true"
      >
        {/* Row 1: L -> R */}
        <PixelNode x={6} y={8} w={146} h={50} sub="INPUT" title="患者对话" compact />
        <PixelArrowRight x1={154} x2={184} y={33} />
        <PixelNode x={186} y={8} w={146} h={50} sub="ROUTER" title="两级路由" compact />

        {/* Down on right */}
        <PixelArrowDown x={259} y1={60} y2={84} />

        {/* Row 2: R -> L */}
        <PixelNode
          x={186}
          y={86}
          w={146}
          h={50}
          sub="SNAPSHOT"
          title="画像/记忆快照"
          tone="info"
          compact
        />
        <PixelArrowLeft x1={154} x2={184} y={111} accent />
        <PixelNode
          x={6}
          y={86}
          w={146}
          h={50}
          sub="ORCHESTRATE"
          title="ReAct 工具编排"
          tone="primary"
          compact
        />

        {/* Bidirectional down on left */}
        <PixelArrowBidirectionalV x={79} y1={138} y2={164} />

        {/* Row 3: L -> R */}
        <PixelNode
          x={6}
          y={166}
          w={146}
          h={50}
          sub="HUMAN LOOP"
          title="HITL 挂起恢复"
          tone="warm"
          compact
        />
        <PixelArrowRight x1={154} x2={184} y={191} accent />
        <PixelNode
          x={186}
          y={166}
          w={146}
          h={50}
          sub="CANARY · EVAL"
          title="灰度熔断 / Eval 评测"
          tone="primary"
          compact
        />
      </svg>
    </div>
  );
}

function DynamicRbacDiagram() {
  const titleId = "diagram-dynamic-rbac-title";
  return (
    <div
      role="img"
      aria-labelledby={titleId}
      className="border-b border-[var(--border-subtle)] bg-[var(--diagram-bg)] px-3 py-3 sm:px-5 sm:py-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span
          id={titleId}
          translate="no"
          className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--ink-secondary)]"
        >
          FLOW.02 · MULTI-DIMENSIONAL DYNAMIC RBAC
        </span>
        <span
          translate="no"
          className="hidden font-mono text-[10px] text-[var(--accent-primary)] sm:inline"
        >
          VERSIONED SNAPSHOT
        </span>
      </div>

      {/* Desktop / Tablet horizontal flow */}
      <svg
        viewBox="0 0 940 98"
        className="hidden h-auto w-full sm:block"
        aria-hidden="true"
      >
        <PixelNode x={8} y={12} w={156} h={56} sub="ORG · DEPT · POST" title="机构/科室/岗位" />
        <PixelArrowRight x1={166} x2={198} y={40} />

        <PixelNode
          x={200}
          y={12}
          w={156}
          h={56}
          sub="SCOPE CHECK"
          title="交集范围校验"
          tone="warm"
        />
        <PixelArrowRight x1={358} x2={390} y={40} />

        <PixelNode
          x={392}
          y={12}
          w={156}
          h={56}
          sub="TXN VERSION++"
          title="事务递增版本"
          tone="info"
        />
        <PixelArrowRight x1={550} x2={582} y={40} accent />

        <PixelNode
          x={584}
          y={12}
          w={156}
          h={56}
          sub="CACHE TOKEN"
          title="Redis 权限快照"
          tone="primary"
        />
        <PixelArrowRight x1={742} x2={774} y={40} accent />

        <PixelNode x={776} y={12} w={156} h={56} sub="LAZY REBUILD" title="过期无感重算" />

        {/* Subtle dashed refresh loop back to Redis snapshot */}
        <path
          d="M 854 70 L 854 88 L 662 88 L 662 72"
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="1"
          strokeDasharray="4 3"
          opacity="0.7"
        />
        <text
          x={758}
          y={84}
          textAnchor="middle"
          fill="var(--accent-primary)"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "8.5px",
            fontWeight: 600,
          }}
        >
          VERSION MISMATCH → REFRESH
        </text>
      </svg>

      {/* Mobile serpentine flow */}
      <svg
        viewBox="0 0 340 226"
        className="block h-auto w-full sm:hidden"
        aria-hidden="true"
      >
        <PixelNode
          x={6}
          y={8}
          w={146}
          h={50}
          sub="ORG · DEPT · POST"
          title="机构/科室/岗位"
          compact
        />
        <PixelArrowRight x1={154} x2={184} y={33} />
        <PixelNode
          x={186}
          y={8}
          w={146}
          h={50}
          sub="SCOPE CHECK"
          title="交集范围校验"
          tone="warm"
          compact
        />

        <PixelArrowDown x={259} y1={60} y2={84} />

        <PixelNode
          x={186}
          y={86}
          w={146}
          h={50}
          sub="TXN VERSION++"
          title="事务递增版本"
          tone="info"
          compact
        />
        <PixelArrowLeft x1={154} x2={184} y={111} accent />
        <PixelNode
          x={6}
          y={86}
          w={146}
          h={50}
          sub="CACHE TOKEN"
          title="Redis 权限快照"
          tone="primary"
          compact
        />

        <PixelArrowDown x={79} y1={138} y2={164} accent />

        <PixelNode
          x={6}
          y={166}
          w={326}
          h={50}
          sub="LAZY REBUILD · VERSION REFRESH"
          title="过期无感重算"
          compact
        />
      </svg>
    </div>
  );
}

function ReliableAsyncDiagram() {
  const titleId = "diagram-reliable-async-title";
  return (
    <div
      role="img"
      aria-labelledby={titleId}
      className="border-b border-[var(--border-subtle)] bg-[var(--diagram-bg)] px-3 py-3 sm:px-5 sm:py-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span
          id={titleId}
          translate="no"
          className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--ink-secondary)]"
        >
          FLOW.03 · OUTBOX &amp; IDEMPOTENT RECOVERY
        </span>
        <span
          translate="no"
          className="hidden font-mono text-[10px] text-[var(--accent-primary)] sm:inline"
        >
          AT-LEAST-ONCE · DLQ
        </span>
      </div>

      {/* Desktop / Tablet horizontal flow */}
      <svg
        viewBox="0 0 940 86"
        className="hidden h-auto w-full sm:block"
        aria-hidden="true"
      >
        <PixelNode
          x={10}
          y={14}
          w={198}
          h={56}
          sub="LOCAL TXN COMMIT"
          title="主事务 + Outbox"
          tone="primary"
        />
        <PixelArrowRight x1={210} x2={248} y={42} accent />

        <PixelNode
          x={250}
          y={14}
          w={198}
          h={56}
          sub="CAS LEASE + VER"
          title="状态机乐观抢占"
          tone="info"
        />
        <PixelArrowRight x1={450} x2={488} y={42} />

        <PixelNode
          x={490}
          y={14}
          w={204}
          h={56}
          sub="BACKOFF · RECONCILE"
          title="退避重试 / 定时查单"
          tone="warm"
        />
        <PixelArrowRight x1={696} x2={734} y={42} />

        <PixelNode
          x={736}
          y={14}
          w={194}
          h={56}
          sub="DLQ · MANUAL REPLAY"
          title="人工治理兜底"
        />
      </svg>

      {/* Mobile 2x2 serpentine flow */}
      <svg
        viewBox="0 0 340 150"
        className="block h-auto w-full sm:hidden"
        aria-hidden="true"
      >
        <PixelNode
          x={6}
          y={8}
          w={146}
          h={50}
          sub="LOCAL TXN"
          title="主事务 + Outbox"
          tone="primary"
          compact
        />
        <PixelArrowRight x1={154} x2={184} y={33} accent />
        <PixelNode
          x={186}
          y={8}
          w={146}
          h={50}
          sub="CAS LEASE"
          title="状态机乐观抢占"
          tone="info"
          compact
        />

        <PixelArrowDown x={259} y1={60} y2={86} />

        <PixelNode
          x={186}
          y={88}
          w={146}
          h={50}
          sub="BACKOFF · QUERY"
          title="退避重试 / 定时查单"
          tone="warm"
          compact
        />
        <PixelArrowLeft x1={154} x2={184} y={113} />
        <PixelNode
          x={6}
          y={88}
          w={146}
          h={50}
          sub="DLQ REPLAY"
          title="人工治理兜底"
          compact
        />
      </svg>
    </div>
  );
}

export function CaseStudyDiagram({ studyId }: { studyId: string }) {
  switch (studyId) {
    case "doctor-react-agent":
      return <DoctorAgentDiagram />;
    case "dynamic-rbac":
      return <DynamicRbacDiagram />;
    case "reliable-async-medical":
      return <ReliableAsyncDiagram />;
    default:
      return null;
  }
}
