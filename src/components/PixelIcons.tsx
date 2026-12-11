import type { SVGProps } from "react";

export function PixelCatMark({
  className = "w-6 h-6",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 14"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Ears */}
      <rect x="2" y="1" width="2" height="2" fill="currentColor" />
      <rect x="12" y="1" width="2" height="2" fill="currentColor" />
      <rect x="3" y="2" width="1" height="1" fill="var(--accent-warm)" />
      <rect x="12" y="2" width="1" height="1" fill="var(--accent-warm)" />
      {/* Head outline & fill */}
      <rect x="2" y="3" width="12" height="8" fill="currentColor" />
      <rect x="3" y="4" width="10" height="6" fill="var(--accent-warm)" />
      {/* Forehead stripe */}
      <rect x="7" y="4" width="2" height="2" fill="currentColor" opacity="0.55" />
      {/* Eyes */}
      <rect x="5" y="6" width="1" height="2" fill="currentColor" />
      <rect x="10" y="6" width="1" height="2" fill="currentColor" />
      {/* Muzzle / cheeks */}
      <rect x="6" y="8" width="4" height="2" fill="#FFFDF8" />
      <rect x="7" y="8" width="2" height="1" fill="currentColor" />
      {/* Whiskers */}
      <rect x="0" y="7" width="2" height="1" fill="currentColor" />
      <rect x="14" y="7" width="2" height="1" fill="currentColor" />
      <rect x="1" y="9" width="1" height="1" fill="currentColor" />
      <rect x="14" y="9" width="1" height="1" fill="currentColor" />
      {/* Paws */}
      <rect x="4" y="11" width="3" height="2" fill="currentColor" />
      <rect x="9" y="11" width="3" height="2" fill="currentColor" />
      <rect x="5" y="11" width="1" height="1" fill="#FFFDF8" />
      <rect x="10" y="11" width="1" height="1" fill="#FFFDF8" />
    </svg>
  );
}

export function PixelSunIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="13" width="2" height="2" />
      <rect x="1" y="7" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="5" y="5" width="6" height="6" />
    </svg>
  );
}

export function PixelMoonIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="6" y="2" width="4" height="2" />
      <rect x="4" y="4" width="4" height="2" />
      <rect x="3" y="6" width="4" height="4" />
      <rect x="4" y="10" width="4" height="2" />
      <rect x="6" y="12" width="6" height="2" />
      <rect x="10" y="10" width="3" height="2" />
      <rect x="11" y="3" width="2" height="2" />
    </svg>
  );
}

export function PixelExternalIcon({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="1" width="6" height="2" />
      <rect x="9" y="3" width="2" height="4" />
      <rect x="7" y="3" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="3" y="7" width="2" height="2" />
      <rect x="1" y="3" width="2" height="8" />
      <rect x="3" y="9" width="6" height="2" />
    </svg>
  );
}

export function PixelStarIcon({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="1" width="2" height="2" />
      <rect x="4" y="3" width="4" height="2" />
      <rect x="1" y="4" width="10" height="2" />
      <rect x="3" y="6" width="6" height="2" />
      <rect x="2" y="8" width="3" height="2" />
      <rect x="7" y="8" width="3" height="2" />
      <rect x="1" y="10" width="2" height="1" />
      <rect x="9" y="10" width="2" height="1" />
    </svg>
  );
}

export function PixelArrowLeftIcon({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="2" width="2" height="2" />
      <rect x="2" y="4" width="2" height="2" />
      <rect x="1" y="5" width="10" height="2" />
      <rect x="2" y="6" width="2" height="2" />
      <rect x="4" y="8" width="2" height="2" />
    </svg>
  );
}

export function PixelGithubIcon({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="1" width="6" height="2" />
      <rect x="3" y="2" width="2" height="2" />
      <rect x="11" y="2" width="2" height="2" />
      <rect x="2" y="4" width="12" height="5" />
      <rect x="3" y="9" width="10" height="2" />
      <rect x="5" y="11" width="6" height="2" />
      <rect x="4" y="13" width="2" height="2" />
      <rect x="10" y="13" width="2" height="2" />
      <rect x="2" y="11" width="2" height="1" />
      <rect x="5" y="5" width="2" height="2" fill="var(--bg-surface)" />
      <rect x="9" y="5" width="2" height="2" fill="var(--bg-surface)" />
    </svg>
  );
}
