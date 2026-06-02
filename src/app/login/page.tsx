"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button, Field, Icon } from "@/components/kit";
import { colors, fontFamily, spacing } from "@/lib/tokens";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const { login, loading, error, isAuthenticated, initializing } = useAuth();
  const router = useRouter();

  // Si ya hay sesión, fuera de aquí.
  useEffect(() => {
    if (!initializing && isAuthenticated) router.replace("/dashboard");
  }, [initializing, isAuthenticated, router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLocalError(null);
    if (!email || !password) {
      setLocalError("Completa todos los campos.");
      return;
    }
    const user = await login(email, password);
    if (user) router.replace("/dashboard");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `48px ${spacing.screenX}px`,
        background: `radial-gradient(1200px 500px at 50% -10%, rgba(0,91,191,0.08), transparent), ${colors.background}`,
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: 440,
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: 24,
          padding: 40,
          boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: spacing.md, marginBottom: spacing.section }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 9999,
              background: colors.brand,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="school" size={28} color={colors.white} />
          </div>
          <span style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 24, letterSpacing: -1, color: colors.brandDeep }}>
            EduTask
          </span>
        </div>

        <h1 style={{ textAlign: "center", fontFamily: fontFamily.display, fontWeight: 800, fontSize: 30, color: colors.text, margin: 0 }}>
          Bienvenido de vuelta
        </h1>
        <p style={{ textAlign: "center", fontFamily: fontFamily.body, fontSize: 16, color: colors.textSecondary, marginTop: spacing.sm, marginBottom: spacing.xl }}>
          Inicia sesión para continuar con tus tareas.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: spacing.lg }}>
          <Field label="Email" placeholder="tu@email.com" type="email" value={email} onChange={setEmail} autoComplete="email" />
          <Field label="Contraseña" placeholder="••••••••" type="password" value={password} onChange={setPassword} autoComplete="current-password" />

          {(localError || error) && (
            <p style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.danger, textAlign: "center", margin: 0 }}>
              {localError ?? error}
            </p>
          )}

          <Button title="Entrar" type="submit" loading={loading} style={{ marginTop: spacing.sm }} />
        </div>

        <p style={{ textAlign: "center", marginTop: spacing.xl, fontFamily: fontFamily.body, fontSize: 14, color: colors.textSecondary }}>
          ¿No tienes cuenta?{" "}
          <Link href="/register" style={{ fontWeight: 600, color: colors.brand }}>
            Regístrate
          </Link>
        </p>
      </form>
    </div>
  );
}
