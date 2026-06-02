// Sistema de diseño portado 1:1 del móvil (theme/tokens.ts del Figma "EduTask").
// En web los usamos como estilos inline (objetos CSSProperties) o variables CSS.

export const colors = {
  brand: "#005BBF",
  brandDeep: "#1D4ED8",
  brandActive: "#1E40AF",
  brandPillBg: "#DBEAFE",
  brandGradient: "linear-gradient(135deg, #005BBF 0%, #1A73E8 100%)",

  tagBlueBg: "#B2C9FE",
  tagBlueText: "#3D5481",
  tagGreenBg: "#89FA9B",
  tagGreenText: "#005320",

  text: "#191C23",
  textSecondary: "#414754",
  textTertiary: "#727785",
  textMuted: "#94A3B8",

  background: "#F9F9FF",
  surface: "#FFFFFF",
  surfaceSoft: "#F2F3FD",
  surfaceFilled: "#E0E2EC",
  surfacePill: "#ECEDF7",

  border: "#E6E8F2",
  borderStrong: "#C1C6D6",

  success: "#006D2C",
  successTint: "rgba(0,109,44,0.05)",

  danger: "#BA1A1A",
  dangerTint: "rgba(255,218,214,0.3)",

  scrim: "rgba(25,28,35,0.4)",

  white: "#FFFFFF",
} as const;

export const accentPalette = [
  "#005BBF",
  "#475E8C",
  "#006D2C",
  "#7C4DFF",
  "#FF5252",
  "#FFAB40",
  "#00BFA5",
] as const;

// Fuentes cargadas con next/font en app/layout.tsx → exponen variables CSS.
export const fontFamily = {
  display: "var(--font-manrope)",
  heading: "var(--font-manrope)",
  body: "var(--font-inter)",
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  section: 40,
  screenX: 24,
} as const;

export const shadow = {
  card: "0 1px 2px rgba(0,0,0,0.05)",
  soft: "0 8px 24px rgba(0,0,0,0.04)",
  lifted: "0 10px 15px rgba(0,0,0,0.1)",
  brand: "0 10px 15px rgba(0,91,191,0.2)",
} as const;

// Mismo helper del móvil: deriva un color estable por lista (el backend no manda color).
export function pickAccent(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return accentPalette[sum % accentPalette.length];
}
