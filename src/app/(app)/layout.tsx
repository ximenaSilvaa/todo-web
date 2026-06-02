"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { PageLoader, TopNav } from "@/components/kit";
import { spacing } from "@/lib/tokens";

// Gating de rutas protegidas (equivalente al RootNavigator del móvil):
// sin sesión → /login. Mientras se inicializa Firebase, mostramos el loader.
// Layout web: TopNav fija arriba + contenido centrado en un contenedor amplio.
export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, initializing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!initializing && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, initializing, router]);

  if (initializing || !isAuthenticated) return <PageLoader />;

  return (
    <div style={{ minHeight: "100vh" }}>
      <TopNav />
      <main className="container" style={{ paddingTop: spacing.xxl, paddingBottom: 64 }}>
        {children}
      </main>
    </div>
  );
}
