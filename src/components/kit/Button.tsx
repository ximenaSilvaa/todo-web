"use client";

import React from "react";
import { colors, fontFamily, radius, shadow } from "@/lib/tokens";

type Variant = "primary" | "secondary" | "danger";

export function Button({
  title,
  onClick,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  icon,
  style,
}: {
  title: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const isDisabled = disabled || loading;

  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    width: "100%",
    paddingInline: 20,
    borderRadius: radius.md,
    border: "none",
    cursor: isDisabled ? "default" : "pointer",
    fontFamily: fontFamily.body,
    fontWeight: 700,
    fontSize: 16,
    opacity: isDisabled ? 0.6 : 1,
    transition: "transform .08s ease, opacity .15s ease, filter .15s ease",
    ...variantStyle(variant),
    ...style,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      style={base}
      className="kit-button"
    >
      {loading ? (
        <span className="kit-spinner" aria-label="Cargando" />
      ) : (
        <>
          {icon}
          {title}
        </>
      )}
    </button>
  );
}

function variantStyle(variant: Variant): React.CSSProperties {
  switch (variant) {
    case "secondary":
      return {
        background: colors.surface,
        color: colors.text,
        border: `1px solid ${colors.borderStrong}`,
      };
    case "danger":
      return { background: colors.danger, color: colors.white };
    case "primary":
    default:
      return {
        background: colors.brandGradient,
        color: colors.white,
        boxShadow: shadow.brand,
      };
  }
}
