"use client";

import React from "react";
import { colors, fontFamily, radius, shadow, spacing } from "@/lib/tokens";
import { Icon } from "./Icon";

export function TaskRow({
  title,
  subtitle,
  completed,
  accent,
  onToggle,
  onClick,
}: {
  title: string;
  subtitle?: string;
  completed: boolean;
  accent?: string;
  onToggle?: () => void;
  onClick?: () => void;
}) {
  const ring = completed ? colors.success : accent ?? colors.borderStrong;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: spacing.md,
        background: colors.surface,
        border: `1px solid ${colors.border}`,
        borderRadius: radius.md,
        padding: spacing.lg,
        boxShadow: shadow.card,
      }}
    >
      <button
        onClick={onToggle}
        aria-label={completed ? "Marcar pendiente" : "Marcar completada"}
        style={{
          width: 24,
          height: 24,
          borderRadius: 9999,
          border: `2px solid ${ring}`,
          background: completed ? colors.success : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          flexShrink: 0,
          padding: 0,
        }}
      >
        {completed ? <Icon name="check" size={14} color={colors.white} strokeWidth={3} /> : null}
      </button>

      <button
        onClick={onClick}
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: "left",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <div
          style={{
            fontFamily: fontFamily.body,
            fontWeight: 600,
            fontSize: 15,
            color: completed ? colors.textMuted : colors.text,
            textDecoration: completed ? "line-through" : "none",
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
              fontSize: 13,
              color: colors.textTertiary,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </button>
    </div>
  );
}
