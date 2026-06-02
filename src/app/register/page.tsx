"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button, Field, Icon } from "@/components/kit";
import { colors, fontFamily, spacing } from "@/lib/tokens";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const { register, loading, error, isAuthenticated, initializing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!initializing && isAuthenticated) router.replace("/dashboard");
  }, [initializing, isAuthenticated, router]);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLocalError(null);
    if (!fullName || !email || !password || !confirm) {
      setLocalError("Completa todos los campos.");
      return;
    }
    if (password !== confirm) {
      setLocalError("Las contraseñas no coinciden.");
      return;
    }
    if (password.length < 6) {
      setLocalError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    const ok = await register({ fullName, email, password, passwordConfirmation: confirm });
    if (ok) router.replace("/dashboard");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `40px ${spacing.screenX}px`,
        background: `radial-gradient(1200px 500px at 50% -10%, rgba(0,91,191,0.08), transparent), ${colors.background}`,
      }}
    >
      <form
        onSubmit={handleRegister}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: 460,
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: 24,
          padding: 40,
          boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: spacing.md, marginBottom: spacing.xl }}>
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
          Crear cuenta
        </h1>
        <p style={{ textAlign: "center", fontFamily: fontFamily.body, fontSize: 16, color: colors.textSecondary, marginTop: spacing.sm, marginBottom: spacing.xl }}>
          Empieza a organizar tus tareas en segundos.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: spacing.lg }}>
          <Field label="Nombre completo" placeholder="Tu nombre" value={fullName} onChange={setFullName} autoComplete="name" />
          <Field label="Email" placeholder="tu@email.com" type="email" value={email} onChange={setEmail} autoComplete="email" />
          <Field label="Contraseña" placeholder="Mínimo 6 caracteres" type="password" value={password} onChange={setPassword} autoComplete="new-password" />
          <Field label="Repetir contraseña" placeholder="••••••••" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" />

          {(localError || error) && (
            <p style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.danger, textAlign: "center", margin: 0 }}>
              {localError ?? error}
            </p>
          )}

          <Button title="Registrarme" type="submit" loading={loading} style={{ marginTop: spacing.sm }} />
        </div>

        <p style={{ textAlign: "center", marginTop: spacing.xl, fontFamily: fontFamily.body, fontSize: 14, color: colors.textSecondary }}>
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" style={{ fontWeight: 600, color: colors.brand }}>
            Inicia sesión
          </Link>
        </p>
      </form>
    </div>
  );
}
