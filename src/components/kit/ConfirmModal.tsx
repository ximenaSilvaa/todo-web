"use client";

import React from "react";
import { colors, fontFamily, radius, spacing } from "@/lib/tokens";
import { Button } from "./Button";

// Modal de confirmación de borrado, fiel al móvil (reemplaza los Alert nativos).
export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = "Eliminar",
  loading = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        background: colors.scrim,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.xl,
        zIndex: 100,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 360,
          background: colors.surface,
          borderRadius: radius.lg,
          padding: spacing.xl,
          display: "flex",
          flexDirection: "column",
          gap: spacing.md,
        }}
      >
        <div style={{ fontFamily: fontFamily.heading, fontWeight: 700, fontSize: 18, color: colors.text }}>
          {title}
        </div>
        <div style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.textSecondary }}>{message}</div>
        <div style={{ display: "flex", gap: spacing.md, marginTop: spacing.sm }}>
          <Button title="Cancelar" variant="secondary" onClick={onCancel} />
          <Button title={confirmLabel} variant="danger" loading={loading} onClick={onConfirm} />
        </div>
      </div>
    </div>
  );
}
