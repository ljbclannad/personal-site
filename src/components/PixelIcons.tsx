import type { SVGProps } from "react";

export function PixelTerminalMark({
  className = "w-5 h-5",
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
      {/* Prompt chevron > */}
      <rect x="2" y="2" width="2" height="2" fill="var(--accent-primary)" />
      <rect x="4" y="4" width="2" height="2" fill="var(--accent-primary)" />
      <rect x="6" y="6" width="2" height="2" fill="var(--accent-primary)" />
      <rect x="4" y="8" width="2" height="2" fill="var(--accent-primary)" />
      <rect x="2" y="10" width="2" height="2" fill="var(--accent-primary)" />
      {/* Cursor underscore _ */}
      <rect x="9" y="10" width="5" height="2" fill="currentColor" />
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

export function PixelArrowRightIcon({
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
      <rect x="6" y="2" width="2" height="2" />
      <rect x="8" y="4" width="2" height="2" />
      <rect x="1" y="5" width="10" height="2" />
      <rect x="8" y="6" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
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

export function PixelMailIcon({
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
      <rect x="1" y="2" width="14" height="2" />
      <rect x="1" y="12" width="14" height="2" />
      <rect x="1" y="4" width="2" height="8" />
      <rect x="13" y="4" width="2" height="8" />
      <rect x="3" y="5" width="2" height="2" />
      <rect x="5" y="7" width="2" height="2" />
      <rect x="7" y="8" width="2" height="2" />
      <rect x="9" y="7" width="2" height="2" />
      <rect x="11" y="5" width="2" height="2" />
    </svg>
  );
}
