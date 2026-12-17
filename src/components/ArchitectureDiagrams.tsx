interface DiagramNodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone?: "default" | "blue" | "emerald" | "amber";
  compact?: boolean;
}

function StudioNode({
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
    tone === "emerald"
      ? "var(--diagram-node-emerald-bg)"
      : tone === "blue"
        ? "var(--diagram-node-blue-bg)"
        : tone === "amber"
          ? "var(--diagram-node-amber-bg)"
          : "var(--diagram-node-bg)";
  const stroke =
    tone === "emerald"
      ? "var(--diagram-node-emerald-stroke)"
      : tone === "blue"
        ? "var(--diagram-node-blue-stroke)"
        : tone === "amber"
          ? "var(--diagram-node-amber-stroke)"
          : "var(--diagram-node-border)";
  const subColor =
    tone === "emerald"
      ? "var(--accent-emerald)"
      : tone === "blue"
        ? "var(--accent-blue)"
        : tone === "amber"
          ? "var(--accent-amber)"
          : "var(--ink-muted)";

  const cx = x + w / 2;
  const subY = y + (compact ? 18 : 21);
  const titleY = y + (compact ? 37 : 42);

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      <text
        x={cx}
        y={subY}
        textAnchor="middle"
        fill={subColor}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: compact ? "8.5px" : "9.5px",
          fontWeight: 600,
          letterSpacing: "0.03em",
        }}
      >
        {sub}
      </text>
      <text
        x={cx}
        y={titleY}
        textAnchor="middle"
        fill="var(--ink-primary)"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: compact ? "11.5px" : "12.5px",
          fontWeight: 600,
        }}
      >
        {title}
      </text>
    </g>
  );
}

function FlowArrowRight({
  x1,
  x2,
  y,
  accent,
}: {
  x1: number;
  x2: number;
  y: number;
  accent?: "blue" | "emerald";
}) {
  const color =
    accent === "blue"
      ? "var(--accent-blue)"
      : accent === "emerald"
        ? "var(--accent-emerald)"
        : "var(--diagram-line)";
  return (
    <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x1} y1={y} x2={x2 - 2} y2={y} />
      <path d={`M ${x2 - 6} ${y - 3.5} L ${x2 - 1} ${y} L ${x2 - 6} ${y + 3.5}`} />
    </g>
  );
}

function FlowArrowLeft({
  x1,
  x2,
  y,
  accent,
}: {
  x1: number;
  x2: number;
  y: number;
  accent?: "blue" | "emerald";
}) {
  const color =
    accent === "blue"
      ? "var(--accent-blue)"
      : accent === "emerald"
        ? "var(--accent-emerald)"
        : "var(--diagram-line)";
  return (
    <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x1 + 2} y1={y} x2={x2} y2={y} />
      <path d={`M ${x1 + 6} ${y - 3.5} L ${x1 + 1} ${y} L ${x1 + 6} ${y + 3.5}`} />
    </g>
  );
}

function FlowArrowBidirectionalH({
  x1,
  x2,
  y,
}: {
  x1: number;
  x2: number;
  y: number;
}) {
  const color = "var(--accent-amber)";
  return (
    <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x1 + 2} y1={y} x2={x2 - 2} y2={y} />
      <path d={`M ${x1 + 6} ${y - 3.5} L ${x1 + 1} ${y} L ${x1 + 6} ${y + 3.5}`} />
      <path d={`M ${x2 - 6} ${y - 3.5} L ${x2 - 1} ${y} L ${x2 - 6} ${y + 3.5}`} />
    </g>
  );
}

function FlowArrowDown({
  x,
  y1,
  y2,
  accent,
}: {
  x: number;
  y1: number;
  y2: number;
  accent?: "blue" | "emerald";
}) {
  const color =
    accent === "blue"
      ? "var(--accent-blue)"
      : accent === "emerald"
        ? "var(--accent-emerald)"
        : "var(--diagram-line)";
  return (
    <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x} y1={y1} x2={x} y2={y2 - 2} />
      <path d={`M ${x - 3.5} ${y2 - 6} L ${x} ${y2 - 1} L ${x + 3.5} ${y2 - 6}`} />
    </g>
  );
}

function FlowArrowBidirectionalV({
  x,
  y1,
  y2,
}: {
  x: number;
  y1: number;
  y2: number;
}) {
  const color = "var(--accent-amber)";
  return (
    <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x} y1={y1 + 2} x2={x} y2={y2 - 2} />
      <path d={`M ${x - 3.5} ${y1 + 6} L ${x} ${y1 + 1} L ${x + 3.5} ${y1 + 6}`} />
      <path d={`M ${x - 3.5} ${y2 - 6} L ${x} ${y2 - 1} L ${x + 3.5} ${y2 - 6}`} />
    </g>
  );
}

function DoctorAgentDiagram() {
  const titleId = "diagram-doctor-agent-title";
  return (
    <div
      role="img"
      aria-labelledby={titleId}
      className="border-b border-[var(--border-divider)] bg-[var(--diagram-bg)] px-4 py-4 sm:px-6"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          id={titleId}
          translate="no"
          className="font-mono text-[11px] font-medium text-[var(--ink-muted)]"
        >
          ReAct Agent &amp; HITL Pipeline
        </span>
        <span
          translate="no"
          className="hidden font-mono text-[11px] text-[var(--accent-blue)] sm:inline"
        >
          Spring AI · Guardrail
        </span>
      </div>

      {/* Desktop horizontal flow */}
      <svg
        viewBox="0 0 940 84"
        className="hidden h-auto w-full sm:block"
        aria-hidden="true"
      >
        <StudioNode x={4} y={14} w={102} h={56} sub="INPUT" title="患者对话" />
        <FlowArrowRight x1={108} x2={130} y={42} />

        <StudioNode x={132} y={14} w={102} h={56} sub="ROUTER" title="两级路由" />
        <FlowArrowRight x1={236} x2={258} y={42} />

        <StudioNode
          x={260}
          y={14}
          w={130}
          h={56}
          sub="SNAPSHOT"
          title="画像/记忆快照"
          tone="blue"
        />
        <FlowArrowRight x1={392} x2={414} y={42} accent="blue" />

        <StudioNode
          x={416}
          y={14}
          w={140}
          h={56}
          sub="ORCHESTRATE"
          title="ReAct 工具编排"
          tone="emerald"
        />
        <FlowArrowBidirectionalH x1={558} x2={586} y={42} />

        <StudioNode
          x={588}
          y={14}
          w={136}
          h={56}
          sub="SUSPEND · RESUME"
          title="HITL 挂起恢复"
          tone="amber"
        />
        <FlowArrowRight x1={726} x2={748} y={42} accent="emerald" />

        <StudioNode
          x={750}
          y={14}
          w={186}
          h={56}
          sub="CANARY · EVAL"
          title="灰度熔断 / Eval 评测"
          tone="blue"
        />
      </svg>

      {/* Mobile serpentine flow */}
      <svg
        viewBox="0 0 340 226"
        className="block h-auto w-full sm:hidden"
        aria-hidden="true"
      >
        <StudioNode x={6} y={8} w={146} h={50} sub="INPUT" title="患者对话" compact />
        <FlowArrowRight x1={154} x2={184} y={33} />
        <StudioNode x={186} y={8} w={146} h={50} sub="ROUTER" title="两级路由" compact />

        <FlowArrowDown x={259} y1={60} y2={84} />

        <StudioNode
          x={186}
          y={86}
          w={146}
          h={50}
          sub="SNAPSHOT"
          title="画像/记忆快照"
          tone="blue"
          compact
        />
        <FlowArrowLeft x1={154} x2={184} y={111} accent="blue" />
        <StudioNode
          x={6}
          y={86}
          w={146}
          h={50}
          sub="ORCHESTRATE"
          title="ReAct 工具编排"
          tone="emerald"
          compact
        />

        <FlowArrowBidirectionalV x={79} y1={138} y2={164} />

        <StudioNode
          x={6}
          y={166}
          w={146}
          h={50}
          sub="HUMAN LOOP"
          title="HITL 挂起恢复"
          tone="amber"
          compact
        />
        <FlowArrowRight x1={154} x2={184} y={191} accent="emerald" />
        <StudioNode
          x={186}
          y={166}
          w={146}
          h={50}
          sub="CANARY · EVAL"
          title="灰度熔断 / Eval 评测"
          tone="blue"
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
      className="border-b border-[var(--border-divider)] bg-[var(--diagram-bg)] px-4 py-4 sm:px-6"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          id={titleId}
          translate="no"
          className="font-mono text-[11px] font-medium text-[var(--ink-muted)]"
        >
          Multi-Dimensional Dynamic RBAC
        </span>
        <span
          translate="no"
          className="hidden font-mono text-[11px] text-[var(--accent-emerald)] sm:inline"
        >
          Versioned Snapshot
        </span>
      </div>

      {/* Desktop horizontal flow */}
      <svg
        viewBox="0 0 940 100"
        className="hidden h-auto w-full sm:block"
        aria-hidden="true"
      >
        <StudioNode x={6} y={12} w={156} h={56} sub="ORG · DEPT · POST" title="机构/科室/岗位" />
        <FlowArrowRight x1={164} x2={198} y={40} />

        <StudioNode
          x={200}
          y={12}
          w={156}
          h={56}
          sub="SCOPE CHECK"
          title="交集范围校验"
          tone="amber"
        />
        <FlowArrowRight x1={358} x2={390} y={40} />

        <StudioNode
          x={392}
          y={12}
          w={156}
          h={56}
          sub="TXN VERSION++"
          title="事务递增版本"
          tone="blue"
        />
        <FlowArrowRight x1={550} x2={582} y={40} accent="emerald" />

        <StudioNode
          x={584}
          y={12}
          w={156}
          h={56}
          sub="CACHE TOKEN"
          title="Redis 权限快照"
          tone="emerald"
        />
        <FlowArrowRight x1={742} x2={774} y={40} accent="emerald" />

        <StudioNode x={776} y={12} w={158} h={56} sub="LAZY REBUILD" title="过期无感重算" />

        {/* Smooth dashed refresh loop back to Redis snapshot */}
        <path
          d="M 854 70 L 854 84 Q 854 90 848 90 L 668 90 Q 662 90 662 84 L 662 72"
          fill="none"
          stroke="var(--accent-emerald)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          opacity="0.72"
        />
        <text
          x={758}
          y={85}
          textAnchor="middle"
          fill="var(--accent-emerald)"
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
        <StudioNode
          x={6}
          y={8}
          w={146}
          h={50}
          sub="ORG · DEPT · POST"
          title="机构/科室/岗位"
          compact
        />
        <FlowArrowRight x1={154} x2={184} y={33} />
        <StudioNode
          x={186}
          y={8}
          w={146}
          h={50}
          sub="SCOPE CHECK"
          title="交集范围校验"
          tone="amber"
          compact
        />

        <FlowArrowDown x={259} y1={60} y2={84} />

        <StudioNode
          x={186}
          y={86}
          w={146}
          h={50}
          sub="TXN VERSION++"
          title="事务递增版本"
          tone="blue"
          compact
        />
        <FlowArrowLeft x1={154} x2={184} y={111} accent="emerald" />
        <StudioNode
          x={6}
          y={86}
          w={146}
          h={50}
          sub="CACHE TOKEN"
          title="Redis 权限快照"
          tone="emerald"
          compact
        />

        <FlowArrowDown x={79} y1={138} y2={164} accent="emerald" />

        <StudioNode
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
      className="border-b border-[var(--border-divider)] bg-[var(--diagram-bg)] px-4 py-4 sm:px-6"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          id={titleId}
          translate="no"
          className="font-mono text-[11px] font-medium text-[var(--ink-muted)]"
        >
          Outbox &amp; Idempotent Recovery
        </span>
        <span
          translate="no"
          className="hidden font-mono text-[11px] text-[var(--accent-emerald)] sm:inline"
        >
          At-Least-Once · DLQ
        </span>
      </div>

      {/* Desktop horizontal flow */}
      <svg
        viewBox="0 0 940 84"
        className="hidden h-auto w-full sm:block"
        aria-hidden="true"
      >
        <StudioNode
          x={6}
          y={14}
          w={200}
          h={56}
          sub="LOCAL TXN COMMIT"
          title="主事务 + Outbox"
          tone="emerald"
        />
        <FlowArrowRight x1={208} x2={248} y={42} accent="emerald" />

        <StudioNode
          x={250}
          y={14}
          w={200}
          h={56}
          sub="CAS LEASE + VER"
          title="状态机乐观抢占"
          tone="blue"
        />
        <FlowArrowRight x1={452} x2={490} y={42} />

        <StudioNode
          x={492}
          y={14}
          w={204}
          h={56}
          sub="BACKOFF · RECONCILE"
          title="退避重试 / 定时查单"
          tone="amber"
        />
        <FlowArrowRight x1={698} x2={736} y={42} />

        <StudioNode
          x={738}
          y={14}
          w={196}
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
        <StudioNode
          x={6}
          y={8}
          w={146}
          h={50}
          sub="LOCAL TXN"
          title="主事务 + Outbox"
          tone="emerald"
          compact
        />
        <FlowArrowRight x1={154} x2={184} y={33} accent="emerald" />
        <StudioNode
          x={186}
          y={8}
          w={146}
          h={50}
          sub="CAS LEASE"
          title="状态机乐观抢占"
          tone="blue"
          compact
        />

        <FlowArrowDown x={259} y1={60} y2={86} />

        <StudioNode
          x={186}
          y={88}
          w={146}
          h={50}
          sub="BACKOFF · QUERY"
          title="退避重试 / 定时查单"
          tone="amber"
          compact
        />
        <FlowArrowLeft x1={154} x2={184} y={113} />
        <StudioNode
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
