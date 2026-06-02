"use client";

import { usePathname, useRouter } from "next/navigation";
import { colors, fontFamily, radius, shadow } from "@/lib/tokens";
import { Icon, IconName } from "./Icon";

const TABS: { href: string; icon: IconName; label: string }[] = [
  { href: "/dashboard", icon: "home", label: "Inicio" },
  { href: "/search", icon: "search", label: "Buscar" },
];

// Tab bar custom estilo Figma (pill azul activo), fija abajo dentro del shell.
export function TabBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "sticky",
        bottom: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
        background: colors.surface,
        borderTopLeftRadius: radius.xl,
        borderTopRightRadius: radius.xl,
        padding: "12px 24px",
        boxShadow: shadow.lifted,
        zIndex: 10,
      }}
    >
      {TABS.map((tab) => {
        const focused = pathname === tab.href;
        const tint = focused ? colors.brandActive : colors.textTertiary;
        return (
          <button
            key={tab.href}
            onClick={() => router.push(tab.href)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 16px",
              borderRadius: radius.lg,
              border: "none",
              cursor: "pointer",
              background: focused ? colors.brandPillBg : "transparent",
              color: tint,
            }}
          >
            <Icon name={tab.icon} size={20} color={tint} />
            {focused ? (
              <span
                style={{
                  fontFamily: fontFamily.body,
                  fontWeight: 500,
                  fontSize: 11,
                  letterSpacing: 0.55,
                  textTransform: "uppercase",
                  color: tint,
                }}
              >
                {tab.label}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}
