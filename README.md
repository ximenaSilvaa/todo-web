# EduTask — Web

Versión **web** del proyecto móvil EduTask (todo-mobile), construida con **Next.js** (App Router) + **React** + **TypeScript**.

- **Proyecto separado** del móvil (este repo).
- **Mismo backend** Quarkus: `https://todo-app-3777108061.us-central1.run.app`.
- **Misma autenticación**: Firebase (proyecto `todo-b05f0`), ID token como `Bearer`.
- **Mismo diseño visual** del Figma móvil (tokens portados a CSS en `src/lib/tokens.ts`).

## Stack

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 14 (App Router) |
| Lenguaje | TypeScript |
| Auth | Firebase Web SDK |
| HTTP | Axios (interceptors Bearer / 401→logout) |
| Estado | React Context (`AuthContext`) |
| Fuentes | Manrope + Inter vía `next/font` |

## Estructura

```
src/
  app/                  # rutas (App Router)
    login, register     # auth (públicas)
    (app)/              # grupo protegido (gating en layout.tsx)
      dashboard         # listas + "Para hoy"
      search            # buscador de listas/tareas
      profile           # perfil + logout
      list/[id]         # detalle de lista
      list/new          # crear lista
      list/[id]/edit    # editar lista
      task/[id]         # crear (id="new") / editar tarea
  components/kit/        # kit visual (Button, Field, ListCard, TaskRow, ...)
  context/AuthContext.tsx
  services/             # mismo contrato del backend que el móvil
  lib/                  # firebase, tokens de diseño, datetime
```

## Desarrollo

```bash
npm install
cp .env.example .env.local   # y rellena las claves (ver abajo)
npm run dev                  # http://localhost:3000
```

### Variables de entorno

Copia `.env.example` a `.env.local`. Usa el **mismo proyecto Firebase que el móvil** (`todo-b05f0`):

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=todo-b05f0.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=todo-b05f0
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=todo-b05f0.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_BACKEND_URL=https://todo-app-3777108061.us-central1.run.app
```

> **Nota:** las variables `NEXT_PUBLIC_*` se inyectan en el cliente (igual que `EXPO_PUBLIC_*` en el móvil). La API key de Firebase es pública por diseño; la seguridad la dan las reglas de Firebase + el filtro del backend.

## Deploy en Vercel

1. Sube este repo a GitHub (ver más abajo) o usa `vercel` CLI.
2. En Vercel: **New Project → importa el repo**. Framework: *Next.js* (autodetectado).
3. En **Settings → Environment Variables**, añade las 7 variables `NEXT_PUBLIC_*` de arriba (Production + Preview).
4. **Deploy**. Vercel detecta Next.js y corre `next build` automáticamente.
5. Tras el deploy, en **Firebase Console → Authentication → Settings → Authorized domains**, agrega el dominio de Vercel (p. ej. `tu-app.vercel.app`) para que el login funcione en producción.

### Vía CLI

```bash
npm i -g vercel
vercel            # primer deploy (preview)
vercel --prod     # deploy a producción
```
