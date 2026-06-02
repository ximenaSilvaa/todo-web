"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { PageLoader } from "@/components/kit";

// Gating de rutas protegidas (equivalente al RootNavigator del móvil):
// sin sesión → /login. Mientras se inicializa Firebase, mostramos el loader.
export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, initializing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!initializing && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, initializing, router]);

  if (initializing || !isAuthenticated) return <PageLoader />;

  return <>{children}</>;
}
