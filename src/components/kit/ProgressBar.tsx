import React from "react";
import { colors, radius } from "@/lib/tokens";

export function ProgressBar({
  progress,
  accent = colors.brand,
}: {
  progress: number; // 0-100
  accent?: string;
}) {
  const pct = Math.max(0, Math.min(100, progress));
  return (
    <div
      style={{
        width: "100%",
        height: 8,
        background: colors.surfaceFilled,
        borderRadius: radius.pill,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: accent,
          borderRadius: radius.pill,
          transition: "width .5s ease",
        }}
      />
    </div>
  );
}
