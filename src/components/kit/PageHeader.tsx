"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { colors, fontFamily, spacing } from "@/lib/tokens";
import { Icon } from "./Icon";

// Encabezado de página interna (no global): botón volver + título + acciones.
// Va dentro del contenido, debajo de la TopNav.
export function PageHeader({
  title,
  right,
  onBack,
  backTo,
}: {
  title: string;
  right?: React.ReactNode;
  onBack?: () => void;
  backTo?: string;
}) {
  const router = useRouter();
  const goBack = onBack ?? (() => (backTo ? router.push(backTo) : router.back()));

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: spacing.md, marginBottom: spacing.xl }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        <button
          onClick={goBack}
          aria-label="Volver"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            borderRadius: 9999,
            border: `1px solid ${colors.border}`,
            background: colors.surface,
            cursor: "pointer",
            color: colors.text,
            flexShrink: 0,
          }}
        >
          <Icon name="back" size={20} />
        </button>
        <h1
          style={{
            fontFamily: fontFamily.heading,
            fontWeight: 700,
            fontSize: 22,
            color: colors.text,
            margin: 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </h1>
      </div>
      {right ? <div style={{ display: "flex", alignItems: "center", gap: spacing.sm }}>{right}</div> : null}
    </div>
  );
}
