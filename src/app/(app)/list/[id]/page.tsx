"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getLists } from "@/services/lists/getLists";
import { deleteList } from "@/services/lists/deleteList";
import { getTasks } from "@/services/tasks/getTasks";
import { updateTask } from "@/services/tasks/updateTask";
import { List, Task } from "@/services/types";
import { Button, ConfirmModal, EmptyState, Icon, PageHeader, Tag, TaskRow } from "@/components/kit";
import { colors, fontFamily, pickAccent, radius, shadow, spacing } from "@/lib/tokens";
import { toBackendDateTime } from "@/lib/datetime";

export default function ListDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [list, setList] = useState<List | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toggleError, setToggleError] = useState<string | null>(null);
  const first = useRef(true);

  const load = useCallback(async () => {
    const [allLists, listTasks] = await Promise.all([getLists(), getTasks(id)]);
    setList(allLists.find((l) => l.id === id) ?? null);
    setTasks(listTasks);
  }, [id]);

  useEffect(() => {
    let active = true;
    (async () => {
      if (first.current) setLoading(true);
      try {
        await load();
        if (active) setError(null);
      } catch (e) {
        if (active) setError((e as Error).message);
      } finally {
        if (active) {
          setLoading(false);
          first.current = false;
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [load]);

  const toggle = useCallback(async (task: Task) => {
    const next = !task.completed;
    setTasks((prev) => prev.map((t) => (t.uuid === task.uuid ? { ...t, completed: next } : t)));
    try {
      await updateTask({
        uuid: task.uuid,
        title: task.title,
        description: task.description,
        completed: next,
        completedAt: next ? toBackendDateTime(new Date()) : null,
        dueDate: task.dueDate,
        listUuid: task.listUuid,
        priority: task.priority,
        ownerId: task.ownerId,
      });
    } catch (e) {
      // revertir el optimista
      setTasks((prev) => prev.map((t) => (t.uuid === task.uuid ? { ...t, completed: task.completed } : t)));
      setToggleError((e as Error).message);
    }
  }, []);

  async function doDelete() {
    setDeleting(true);
    try {
      await deleteList(id);
      router.push("/dashboard");
    } catch (e) {
      setDeleting(false);
      setConfirmOpen(false);
      setError((e as Error).message);
    }
  }

  const accent = pickAccent(id ?? "");

  const { pending, completed } = useMemo(() => {
    return {
      pending: tasks.filter((t) => !t.completed),
      completed: tasks.filter((t) => t.completed),
    };
  }, [tasks]);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto" }}>
      <PageHeader
        title={list?.title ?? "Lista"}
        backTo="/dashboard"
        right={
          <>
            <button onClick={() => router.push(`/list/${id}/edit`)} aria-label="Editar" style={iconBtn(colors.textSecondary)}>
              <Icon name="edit" size={20} />
            </button>
            <button onClick={() => setConfirmOpen(true)} aria-label="Eliminar" style={iconBtn(colors.danger)}>
              <Icon name="trash" size={20} />
            </button>
          </>
        }
      />

      <div>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: spacing.section }}>
            <span className="page-spinner" />
          </div>
        ) : error ? (
          <EmptyState icon="cloud-off" title="No pudimos cargar la lista" subtitle={error} />
        ) : (
          <>
            <div style={{ background: colors.brandGradient, borderRadius: radius.md, padding: spacing.xxl, display: "flex", flexDirection: "column", gap: spacing.md, marginBottom: spacing.lg, boxShadow: shadow.lifted }}>
              <span style={{ alignSelf: "flex-start", background: "rgba(255,255,255,0.2)", borderRadius: radius.pill, padding: "4px 12px", fontFamily: fontFamily.body, fontWeight: 700, fontSize: 11, letterSpacing: 1.1, textTransform: "uppercase", color: colors.white }}>
                Lista
              </span>
              <h1 style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 28, color: colors.white, margin: 0 }}>{list?.title}</h1>
              {list?.description ? (
                <p style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.brandPillBg, margin: 0 }}>{list.description}</p>
              ) : null}
            </div>

            <div style={{ ...eyebrow, marginBottom: spacing.md }}>Tareas</div>
            <Button
              title="Nueva tarea"
              onClick={() => router.push(`/task/new?listId=${id}`)}
              icon={<Icon name="add" size={20} color={colors.white} />}
              style={{ marginBottom: spacing.section }}
            />

            {toggleError && (
              <p style={{ fontFamily: fontFamily.body, fontSize: 13, color: colors.danger }}>{toggleError}</p>
            )}

            {tasks.length === 0 ? (
              <EmptyState icon="check-done" title="Sin tareas todavía" subtitle="Usa el botón “Nueva tarea” de arriba para empezar a organizarte." />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: spacing.section }}>
                {pending.length > 0 && (
                  <Section title="Tareas pendientes" badge={`${pending.length} restantes`}>
                    {pending.map((t) => (
                      <TaskRow key={t.uuid} title={t.title} subtitle={t.description} completed={false} accent={accent} onToggle={() => toggle(t)} onClick={() => router.push(`/task/${t.uuid}`)} />
                    ))}
                  </Section>
                )}
                {completed.length > 0 && (
                  <Section title="Completadas" badge={`${completed.length}`}>
                    {completed.map((t) => (
                      <TaskRow key={t.uuid} title={t.title} subtitle={t.description} completed onToggle={() => toggle(t)} onClick={() => router.push(`/task/${t.uuid}`)} />
                    ))}
                  </Section>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Eliminar lista"
        message="Se eliminará la lista y sus tareas. Esta acción no se puede deshacer."
        loading={deleting}
        onConfirm={doDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

function Section({ title, badge, children }: { title: string; badge: string; children: React.ReactNode }) {
  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: spacing.md }}>
        <span style={eyebrow}>{title}</span>
        <Tag label={badge} tone="neutral" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: spacing.md }}>{children}</div>
    </section>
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

function iconBtn(color: string): React.CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    borderRadius: 9999,
    border: `1px solid ${colors.border}`,
    background: colors.surface,
    cursor: "pointer",
    color,
  };
}
