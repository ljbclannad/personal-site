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

export function PixelSparkle({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 11 11"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="0" width="1" height="3" />
      <rect x="5" y="8" width="1" height="3" />
      <rect x="0" y="5" width="3" height="1" />
      <rect x="8" y="5" width="3" height="1" />
      <rect x="4" y="4" width="3" height="3" />
      <rect x="5" y="5" width="1" height="1" fill="var(--bg-surface)" />
    </svg>
  );
}

export function PixelCloudMini({
  className = "h-5 w-11",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 22 10"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="7" y="1" width="6" height="2" />
      <rect x="4" y="3" width="13" height="2" />
      <rect x="1" y="5" width="20" height="3" />
      <rect x="3" y="8" width="16" height="1" opacity="0.5" />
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
          <PixelSparkle className="absolute top-14 left-6 h-4 w-4 text-[var(--accent-warm)] opacity-45" />
          <PixelCloudMini className="absolute top-28 right-6 h-5 w-11 text-[var(--accent-primary)] opacity-20" />
          <PixelSparkle className="absolute right-10 bottom-16 h-3.5 w-3.5 text-[var(--accent-primary)] opacity-35" />
        </>
      ) : (
        <>
          <PixelCloudMini className="absolute top-16 left-5 h-5 w-11 text-[var(--accent-warm)] opacity-22" />
          <PixelSparkle className="absolute top-24 right-8 h-4 w-4 text-[var(--accent-primary)] opacity-40" />
          <PixelSparkle className="absolute bottom-20 left-10 h-3.5 w-3.5 text-[var(--accent-warm)] opacity-38" />
        </>
      )}
    </div>
  );
}
