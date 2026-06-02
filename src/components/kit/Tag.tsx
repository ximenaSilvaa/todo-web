import React from "react";
import { colors, fontFamily, radius } from "@/lib/tokens";

type Tone = "neutral" | "brand" | "blue" | "green";

const TONES: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: colors.surfacePill, fg: colors.textSecondary },
  brand: { bg: colors.brandPillBg, fg: colors.brandActive },
  blue: { bg: colors.tagBlueBg, fg: colors.tagBlueText },
  green: { bg: colors.tagGreenBg, fg: colors.tagGreenText },
};

export function Tag({
  label,
  tone = "neutral",
  style,
}: {
  label: string;
  tone?: Tone;
  style?: React.CSSProperties;
}) {
  const t = TONES[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: t.bg,
        color: t.fg,
        borderRadius: radius.pill,
        padding: "4px 12px",
        fontFamily: fontFamily.body,
        fontWeight: 700,
        fontSize: 11,
        letterSpacing: 1.1,
        textTransform: "uppercase",
        ...style,
      }}
    >
      {label}
    </span>
  );
}
