"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getLists } from "@/services/lists/getLists";
import { getAllTasks } from "@/services/tasks/getAllTasks";
import { List, Task } from "@/services/types";
import { EmptyState, Icon, TaskRow } from "@/components/kit";
import { colors, fontFamily, pickAccent, radius, spacing } from "@/lib/tokens";

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [lists, setLists] = useState<List[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [l, t] = await Promise.all([getLists(), getAllTasks()]);
        setLists(l);
        setTasks(t);
      } catch {
        /* el interceptor ya maneja 401 */
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const q = query.trim().toLowerCase();

  const matchedLists = useMemo(
    () => (q ? lists.filter((l) => l.title.toLowerCase().includes(q) || l.description?.toLowerCase().includes(q)) : []),
    [q, lists],
  );
  const matchedTasks = useMemo(
    () => (q ? tasks.filter((t) => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q)) : []),
    [q, tasks],
  );

  const hasResults = matchedLists.length > 0 || matchedTasks.length > 0;

  return (
    <>
      <h1 style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 32, letterSpacing: -0.8, color: colors.text, margin: 0 }}>
        Buscar
      </h1>
      <p style={{ fontFamily: fontFamily.body, fontSize: 16, color: colors.textSecondary, marginTop: spacing.xs, marginBottom: spacing.lg }}>
        Encuentra listas y tareas al instante.
      </p>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: spacing.sm,
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: radius.md,
          padding: "14px 18px",
          color: colors.textTertiary,
          maxWidth: 560,
        }}
      >
        <Icon name="search" size={20} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe para buscar…"
          style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: fontFamily.body, fontSize: 16, color: colors.text }}
        />
      </div>

      <div style={{ marginTop: spacing.xl }}>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: spacing.section }}>
            <span className="page-spinner" />
          </div>
        ) : !q ? (
          <EmptyState icon="search" title="Empieza a escribir" subtitle="Busca por título o descripción en todas tus listas y tareas." />
        ) : !hasResults ? (
          <EmptyState icon="cloud-off" title="Sin resultados" subtitle={`No encontramos nada para “${query}”.`} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: spacing.section }}>
            {matchedLists.length > 0 && (
              <section>
                <span style={eyebrow}>Listas</span>
                <div className="card-grid" style={{ marginTop: spacing.md }}>
                  {matchedLists.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => router.push(`/list/${l.id}`)}
                      className="kit-card"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: spacing.md,
                        background: colors.surface,
                        border: `1px solid ${colors.border}`,
                        borderRadius: radius.md,
                        padding: spacing.lg,
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <span style={{ width: 6, height: 28, borderRadius: radius.pill, background: pickAccent(l.id) }} />
                      <span style={{ flex: 1, minWidth: 0, fontFamily: fontFamily.heading, fontWeight: 700, fontSize: 15, color: colors.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {l.title}
                      </span>
                      <Icon name="chevron-right" size={18} color={colors.textMuted} />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {matchedTasks.length > 0 && (
              <section>
                <span style={eyebrow}>Tareas</span>
                <div style={{ marginTop: spacing.md, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: spacing.md }}>
                  {matchedTasks.map((t) => (
                    <TaskRow
                      key={t.uuid}
                      title={t.title}
                      subtitle={t.description}
                      completed={t.completed}
                      accent={pickAccent(t.listUuid)}
                      onClick={() => router.push(`/task/${t.uuid}`)}
                      onToggle={() => router.push(`/task/${t.uuid}`)}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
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
