"use client";

import { useId, type CSSProperties } from "react";

export function Kicker({
  n,
  label,
  light,
}: {
  n: string;
  label: string;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-4 font-mono text-xs tracking-[0.4em] ${
        light ? "text-aqua" : "text-teal"
      }`}
    >
      <span className={`h-px w-12 ${light ? "bg-aqua" : "bg-teal"}`} />
      CHAPTER {n} · {label}
    </p>
  );
}

export function Drop({
  className = "",
  style,
  id,
}: {
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const reactId = useId();
  const gradId = id || `drop-grad-${reactId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 40 56"
      width="40"
      height="56"
      className={`drop-svg !max-w-none ${className}`}
      style={{ maxWidth: "none", ...style }}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="1">
          <stop
            offset="0%"
            stopColor="#34dde5"
            style={{ stopColor: "var(--aqua, #34dde5)" }}
          />
          <stop
            offset="100%"
            stopColor="#007598"
            style={{ stopColor: "var(--teal, #007598)" }}
          />
        </linearGradient>
      </defs>
      <path
        d="M20 0 C 20 0, 40 26, 40 36 A 20 20 0 0 1 0 36 C 0 26, 20 0, 20 0Z"
        fill={`url(#${gradId})`}
      />
      <ellipse
        cx="13"
        cy="34"
        rx="4"
        ry="7"
        fill="#f3f8fa"
        style={{ fill: "var(--foam, #f3f8fa)" }}
        opacity=".55"
      />
    </svg>
  );
}
