"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { User } from "@/services/types";
import { getProfile } from "@/services/user/getProfile";
import { Avatar, Button, Icon, PageHeader, Tag } from "@/components/kit";
import { colors, fontFamily, radius, shadow, spacing } from "@/lib/tokens";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const name = profile?.fullName ?? user?.displayName ?? "Usuario";
  const email = profile?.email ?? user?.email ?? "";

  async function handleLogout() {
    await logout();
    router.replace("/login");
  }

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <PageHeader title="Perfil" backTo="/dashboard" />

      <div style={{ display: "flex", alignItems: "center", gap: spacing.lg, background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: radius.lg, padding: spacing.xl, boxShadow: shadow.soft }}>
        <Avatar name={name} size={72} />
        {loading ? (
          <span className="page-spinner" />
        ) : (
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: fontFamily.heading, fontWeight: 700, fontSize: 22, color: colors.text }}>{name}</div>
            <div style={{ fontFamily: fontFamily.body, fontSize: 15, color: colors.textSecondary }}>{email}</div>
            <Tag label="Estudiante" tone="brand" style={{ marginTop: spacing.sm }} />
          </div>
        )}
      </div>

      <section style={{ marginTop: spacing.section, display: "flex", flexDirection: "column", gap: spacing.md }}>
        <div style={{ display: "flex", alignItems: "center", gap: spacing.md }}>
          <span style={{ width: 6, height: 24, borderRadius: radius.pill, background: colors.brand }} />
          <h2 style={{ fontFamily: fontFamily.heading, fontWeight: 700, fontSize: 18, color: colors.text, margin: 0 }}>Sobre el proyecto</h2>
        </div>
        <div style={{ background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: radius.md, padding: spacing.xl, display: "flex", flexDirection: "column", gap: spacing.md, boxShadow: shadow.card }}>
          <p style={{ fontFamily: fontFamily.body, fontWeight: 600, fontSize: 16, color: colors.brand, margin: 0 }}>
            EduTask es una app de gestión de tareas académicas. Esta es la versión web, construida con Next.js.
          </p>
          <p style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.textSecondary, margin: 0 }}>
            Comparte el mismo backend (Quarkus) y la misma autenticación (Firebase) que la app móvil, reutilizando el sistema de diseño del Figma.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs }}>
            <Tag label="Next.js" tone="blue" />
            <Tag label="React" tone="blue" />
            <Tag label="Quarkus API" tone="green" />
          </div>
        </div>
      </section>

      <Button
        title="Cerrar sesión"
        variant="secondary"
        onClick={handleLogout}
        icon={<Icon name="logout" size={18} color={colors.text} />}
        style={{ marginTop: spacing.section, width: "auto" }}
      />
    </div>
  );
}
