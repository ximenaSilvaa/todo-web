"use client";

import React, { useId } from "react";
import { colors, fontFamily, radius } from "@/lib/tokens";

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  multiline = false,
  autoComplete,
  autoCapitalize,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "password";
  multiline?: boolean;
  autoComplete?: string;
  autoCapitalize?: string;
}) {
  const id = useId();

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: colors.surfaceSoft,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.md,
    padding: "14px 16px",
    fontFamily: fontFamily.body,
    fontSize: 16,
    color: colors.text,
    outline: "none",
    resize: multiline ? "vertical" : "none",
    minHeight: multiline ? 96 : undefined,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label
        htmlFor={id}
        style={{
          fontFamily: fontFamily.body,
          fontWeight: 600,
          fontSize: 14,
          color: colors.text,
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
          rows={4}
        />
      ) : (
        <input
          id={id}
          value={value}
          placeholder={placeholder}
          type={type}
          autoComplete={autoComplete}
          autoCapitalize={autoCapitalize}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = colors.brand)}
          onBlur={(e) => (e.currentTarget.style.borderColor = colors.border)}
        />
      )}
    </div>
  );
}
