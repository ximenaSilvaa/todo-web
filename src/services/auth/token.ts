import { auth } from "@/lib/firebase";

// En web el ID token vive en el SDK de Firebase; pedimos uno fresco cuando hay
// usuario. Guardamos copia en localStorage como respaldo (igual que el móvil
// usaba AsyncStorage). getIdToken() refresca solo si está por expirar.
const TOKEN_KEY = "auth_token";

export async function getToken(): Promise<string | null> {
  const current = auth.currentUser;
  if (current) {
    const fresh = await current.getIdToken();
    if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, fresh);
    return fresh;
  }
  if (typeof window !== "undefined") return localStorage.getItem(TOKEN_KEY);
  return null;
}

export function saveToken(token: string): void {
  if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
}
