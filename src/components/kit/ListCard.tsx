"use client";

import React from "react";
import { colors, fontFamily, radius, shadow, spacing } from "@/lib/tokens";
import { ProgressBar } from "./ProgressBar";
import { Icon } from "./Icon";

export function ListCard({
  title,
  subtitle,
  accent,
  progress,
  meta,
  onClick,
}: {
  title: string;
  subtitle?: string;
  accent: string;
  progress: number;
  meta: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="kit-card"
      style={{
        display: "block",
        width: "100%",
        textAlign: "left",
        background: colors.surface,
        border: `1px solid ${colors.border}`,
        borderRadius: radius.lg,
        padding: spacing.xl,
        cursor: "pointer",
        boxShadow: shadow.soft,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: spacing.md, marginBottom: spacing.md }}>
        <span style={{ width: 6, height: 28, borderRadius: radius.pill, background: accent, flexShrink: 0 }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontFamily: fontFamily.heading,
              fontWeight: 700,
              fontSize: 16,
              color: colors.text,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                fontFamily: fontFamily.body,
                fontSize: 14,
                color: colors.textTertiary,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
        <Icon name="chevron-right" size={18} color={colors.textMuted} />
      </div>

      <ProgressBar progress={progress} accent={accent} />
      <div
        style={{
          marginTop: spacing.sm,
          fontFamily: fontFamily.body,
          fontSize: 12,
          color: colors.textSecondary,
        }}
      >
        {meta}
      </div>
    </button>
  );
}
