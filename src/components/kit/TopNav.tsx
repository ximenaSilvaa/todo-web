"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getProfile } from "@/services/user/getProfile";
import { colors, fontFamily } from "@/lib/tokens";
import { Avatar } from "./Avatar";
import { Icon, IconName } from "./Icon";

const LINKS: { href: string; icon: IconName; label: string }[] = [
  { href: "/dashboard", icon: "home", label: "Inicio" },
  { href: "/search", icon: "search", label: "Buscar" },
];

// Barra de navegación superior estándar de escritorio: marca a la izquierda,
// enlaces en el centro, avatar + logout a la derecha. Sticky en todo el sitio
// protegido (reemplaza la tab bar inferior del móvil).
export function TopNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [name, setName] = useState<string>(user?.displayName ?? user?.email ?? "U");

  useEffect(() => {
    getProfile()
      .then((p) => setName(p.fullName))
      .catch(() => {});
  }, []);

  async function handleLogout() {
    await logout();
    router.replace("/login");
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "saturate(180%) blur(12px)",
        WebkitBackdropFilter: "saturate(180%) blur(12px)",
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <div
        className="container"
        style={{ height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}
      >
        {/* Marca */}
        <button
          onClick={() => router.push("/dashboard")}
          style={{ display: "flex", alignItems: "center", gap: 10, border: "none", background: "transparent", cursor: "pointer", padding: 0 }}
        >
          <span style={{ width: 36, height: 36, borderRadius: 9999, background: colors.brand, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="school" size={20} color={colors.white} />
          </span>
          <span style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 20, letterSpacing: -0.8, color: colors.brandDeep }}>
            EduTask
          </span>
        </button>

        {/* Enlaces */}
        <nav style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <button key={l.href} onClick={() => router.push(l.href)} className={`nav-link${active ? " active" : ""}`}>
                <Icon name={l.icon} size={18} color={active ? colors.brandActive : colors.textSecondary} />
                <span className="nav-label">{l.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Cuenta */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => router.push("/profile")}
            title="Perfil"
            style={{ display: "flex", alignItems: "center", gap: 8, border: "none", background: "transparent", cursor: "pointer", padding: 2, borderRadius: 9999 }}
          >
            <Avatar name={name} size={36} />
          </button>
          <button
            onClick={handleLogout}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 9999, border: `1px solid ${colors.border}`, background: colors.surface, cursor: "pointer", color: colors.textSecondary }}
          >
            <Icon name="logout" size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
