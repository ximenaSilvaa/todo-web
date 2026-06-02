"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { colors, fontFamily, spacing } from "@/lib/tokens";
import { Icon } from "./Icon";
import { Avatar } from "./Avatar";

// Variante "brand" (logo + avatar, en el dashboard) y "back" (flecha + título).
export function AppHeader({
  variant,
  title,
  userName,
  right,
  onBack,
}: {
  variant: "brand" | "back";
  title?: string;
  userName?: string;
  right?: React.ReactNode;
  onBack?: () => void;
}) {
  const router = useRouter();

  const bar: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingInline: spacing.screenX,
    height: 64,
    background: colors.surface,
    borderBottom: `1px solid ${colors.border}`,
    position: "sticky",
    top: 0,
    zIndex: 10,
  };

  if (variant === "brand") {
    return (
      <header style={bar}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 9999,
              background: colors.brand,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="school" size={20} color={colors.white} />
          </div>
          <span
            style={{
              fontFamily: fontFamily.display,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: -0.8,
              color: colors.brandDeep,
            }}
          >
            EduTask
          </span>
        </div>
        <button
          onClick={() => router.push("/profile")}
          style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0 }}
          aria-label="Perfil"
        >
          <Avatar name={userName || "U"} size={36} />
        </button>
      </header>
    );
  }

  return (
    <header style={bar}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        <button
          onClick={onBack ?? (() => router.back())}
          style={{ border: "none", background: "transparent", cursor: "pointer", padding: 4, color: colors.text }}
          aria-label="Volver"
        >
          <Icon name="back" size={22} />
        </button>
        <span
          style={{
            fontFamily: fontFamily.heading,
            fontWeight: 700,
            fontSize: 18,
            color: colors.text,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </span>
      </div>
      {right ? <div style={{ display: "flex", alignItems: "center", gap: spacing.lg }}>{right}</div> : <div />}
    </header>
  );
}
