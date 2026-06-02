import React from "react";
import { colors, fontFamily, spacing } from "@/lib/tokens";
import { Icon, IconName } from "./Icon";

export function EmptyState({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: spacing.sm,
        padding: spacing.section,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 9999,
          background: colors.surfaceSoft,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing.sm,
          color: colors.textTertiary,
        }}
      >
        <Icon name={icon} size={28} />
      </div>
      <div style={{ fontFamily: fontFamily.heading, fontWeight: 700, fontSize: 18, color: colors.text }}>
        {title}
      </div>
      {subtitle ? (
        <div style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.textSecondary, maxWidth: 320 }}>
          {subtitle}
        </div>
      ) : null}
      {action ? <div style={{ marginTop: spacing.md, width: "100%", maxWidth: 240 }}>{action}</div> : null}
    </div>
  );
}
