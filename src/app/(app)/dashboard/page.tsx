"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getLists } from "@/services/lists/getLists";
import { getAllTasks } from "@/services/tasks/getAllTasks";
import { getProfile } from "@/services/user/getProfile";
import { List, Task } from "@/services/types";
import { Button, EmptyState, Icon, ListCard } from "@/components/kit";
import { colors, fontFamily, pickAccent, spacing } from "@/lib/tokens";

function isToday(iso: string | null): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function priorityLabel(p: Task["priority"]): string {
  return p === "HIGH" ? "Alta" : p === "MEDIUM" ? "Media" : "Baja";
}

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [lists, setLists] = useState<List[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [name, setName] = useState<string | null>(user?.displayName ?? null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [listsData, tasksData] = await Promise.all([getLists(), getAllTasks()]);
    setLists(listsData);
    setTasks(tasksData);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        await load();
        if (active) setError(null);
      } catch (e) {
        if (active) setError((e as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [load]);

  useEffect(() => {
    getProfile()
      .then((p) => setName(p.fullName))
      .catch(() => {});
  }, []);

  const statsFor = (listId: string) => {
    const ofList = tasks.filter((t) => t.listUuid === listId);
    const total = ofList.length;
    const done = ofList.filter((t) => t.completed).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, pct };
  };

  const displayName = name ?? user?.email ?? "";
  const firstName = displayName.split(/\s+/)[0] || "Hola";
  const dueToday = tasks.filter((t) => !t.completed && isToday(t.dueDate));

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: spacing.section }}>
        <span className="page-spinner" />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon="cloud-off"
        title="No pudimos cargar tus listas"
        subtitle={error}
        action={<Button title="Reintentar" variant="secondary" onClick={() => load().catch((e) => setError((e as Error).message))} />}
      />
    );
  }

  return (
    <>
      {/* Encabezado de bienvenida + acción principal */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: spacing.lg, flexWrap: "wrap", marginBottom: spacing.xl }}>
        <div>
          <h1 style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 36, letterSpacing: -0.9, color: colors.text, margin: 0 }}>
            Hola, {firstName}
          </h1>
          <p style={{ fontFamily: fontFamily.body, fontSize: 18, color: colors.textSecondary, marginTop: spacing.xs, marginBottom: 0 }}>
            Enfócate en lo que importa hoy.
          </p>
        </div>
        <Button
          title="Nueva lista"
          onClick={() => router.push("/list/new")}
          icon={<Icon name="add" size={20} color={colors.white} />}
          style={{ width: "auto" }}
        />
      </div>

      {/* "Para hoy" */}
      {dueToday.length > 0 && (
        <section style={{ marginBottom: spacing.section }}>
          <span style={eyebrow}>Para hoy</span>
          <div style={{ marginTop: spacing.md, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: spacing.md }}>
            {dueToday.map((t) => (
              <button
                key={t.uuid}
                onClick={() => router.push(`/task/${t.uuid}`)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: spacing.md,
                  background: colors.surface,
                  borderRadius: 12,
                  border: `1px solid ${colors.border}`,
                  padding: `${spacing.md}px ${spacing.lg}px`,
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: 4, background: colors.brand, flexShrink: 0 }} />
                <span style={{ flex: 1, minWidth: 0, fontFamily: fontFamily.body, fontWeight: 600, fontSize: 14, color: colors.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {t.title}
                </span>
                <span style={{ fontFamily: fontFamily.body, fontSize: 12, color: colors.textSecondary }}>{priorityLabel(t.priority)}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Listas */}
      <div style={{ ...eyebrow, marginBottom: spacing.md }}>Tus listas</div>

      {lists.length === 0 ? (
        <EmptyState
          icon="albums"
          title="Todavía no tienes listas"
          subtitle="Crea tu primera lista para empezar a organizar tus tareas."
          action={<Button title="Crear lista" onClick={() => router.push("/list/new")} />}
        />
      ) : (
        <div className="card-grid">
          {lists.map((item, index) => {
            const s = statsFor(item.id);
            return (
              <div key={item.id} className="kit-enter" style={{ animationDelay: `${index * 40}ms` }}>
                <ListCard
                  title={item.title}
                  subtitle={item.description}
                  accent={pickAccent(item.id)}
                  progress={s.pct}
                  meta={`${s.done}/${s.total} tareas completadas`}
                  onClick={() => router.push(`/list/${item.id}`)}
                />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

const eyebrow: React.CSSProperties = {
  fontFamily: fontFamily.body,
  fontWeight: 700,
  fontSize: 14,
  letterSpacing: 1.4,
  textTransform: "uppercase",
  color: colors.textSecondary,
};
