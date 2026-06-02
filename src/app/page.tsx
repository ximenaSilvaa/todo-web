"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { PageLoader } from "@/components/kit/PageLoader";

// Raíz: redirige según la sesión (igual que RootNavigator del móvil).
export default function IndexPage() {
  const { isAuthenticated, initializing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (initializing) return;
    router.replace(isAuthenticated ? "/dashboard" : "/login");
  }, [isAuthenticated, initializing, router]);

  return <PageLoader />;
}
