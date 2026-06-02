"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { getAllTasks } from "@/services/tasks/getAllTasks";
import { createTask } from "@/services/tasks/createTask";
import { updateTask } from "@/services/tasks/updateTask";
import { deleteTask } from "@/services/tasks/deleteTask";
import { getLists } from "@/services/lists/getLists";
import { Priority, Task } from "@/services/types";
import { AppHeader, Button, ConfirmModal, Field, Icon } from "@/components/kit";
import { colors, fontFamily, radius, spacing } from "@/lib/tokens";
import { backendToDateInput, dateInputToBackend } from "@/lib/datetime";

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: "LOW", label: "Baja", color: colors.success },
  { value: "MEDIUM", label: "Media", color: colors.brand },
  { value: "HIGH", label: "Alta", color: colors.danger },
];

export default function TaskFormPage() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const listIdParam = searchParams.get("listId");
  const router = useRouter();
  const isNew = id === "new";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [dueDate, setDueDate] = useState<string>(""); // value de <input type="date">
  const [listUuid, setListUuid] = useState<string>(listIdParam ?? "");
  const [listName, setListName] = useState<string>("");

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const original = useRef<Task | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [tasks, lists] = await Promise.all([
          isNew ? Promise.resolve<Task[]>([]) : getAllTasks(),
          getLists(),
        ]);

        if (!isNew) {
          const found = tasks.find((t) => t.uuid === id) ?? null;
          original.current = found;
          if (found) {
            setTitle(found.title);
            setDescription(found.description);
            setPriority(found.priority);
            setDueDate(backendToDateInput(found.dueDate));
            setListUuid(found.listUuid);
          }
        }

        const targetListId = isNew ? listIdParam : original.current?.listUuid;
        const l = lists.find((x) => x.id === targetListId);
        if (l) setListName(l.title);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isNew, listIdParam]);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Ponle un título a la tarea.");
      return;
    }
    if (!listUuid) {
      setError("No se pudo determinar a qué lista pertenece.");
      return;
    }
    setError(null);
    setSaving(true);
    const due = dateInputToBackend(dueDate);
    try {
      if (isNew) {
        await createTask({ title: title.trim(), description: description.trim(), dueDate: due, priority, listUuid });
      } else {
        await updateTask({
          uuid: id,
          title: title.trim(),
          description: description.trim(),
          completed: original.current?.completed ?? false,
          completedAt: original.current?.completedAt ?? null,
          dueDate: due,
          listUuid,
          priority,
          ownerId: original.current?.ownerId,
        });
      }
      router.back();
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  }

  async function doDelete() {
    setDeleting(true);
    try {
      await deleteTask(id);
      router.back();
    } catch (e) {
      setDeleting(false);
      setConfirmOpen(false);
      setError((e as Error).message);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: colors.background, display: "flex", flexDirection: "column" }}>
      <AppHeader
        variant="back"
        title={isNew ? "Nueva tarea" : "Editar tarea"}
        right={
          !isNew ? (
            <button onClick={() => setConfirmOpen(true)} aria-label="Eliminar" style={{ border: "none", background: "transparent", cursor: "pointer", padding: 4, color: colors.danger, display: "flex" }}>
              <Icon name="trash" size={20} />
            </button>
          ) : undefined
        }
      />

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: spacing.section }}>
          <span className="page-spinner" />
        </div>
      ) : (
        <form onSubmit={onSave} style={{ flex: 1, padding: `${spacing.lg}px ${spacing.screenX}px`, display: "flex", flexDirection: "column", gap: spacing.xl }}>
          {listName ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, alignSelf: "flex-start", background: "rgba(0,91,191,0.1)", borderRadius: radius.pill, padding: "6px 12px", color: colors.brand }}>
              <Icon name="folder" size={14} />
              <span style={{ fontFamily: fontFamily.body, fontSize: 12 }}>{listName}</span>
            </span>
          ) : null}

          <Field label="Título" placeholder="¿Qué hay que hacer?" value={title} onChange={setTitle} />
          <Field label="Descripción" placeholder="Detalles, notas, enlaces…" value={description} onChange={setDescription} multiline />

          <div style={{ display: "flex", flexDirection: "column", gap: spacing.md }}>
            <span style={groupLabel}>Prioridad</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: spacing.sm }}>
              {PRIORITIES.map((p) => {
                const active = priority === p.value;
                return (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "10px 16px",
                      borderRadius: radius.pill,
                      border: `1px solid ${active ? p.color : colors.border}`,
                      background: active ? p.color : colors.surface,
                      color: active ? colors.white : colors.textSecondary,
                      cursor: "pointer",
                      fontFamily: fontFamily.body,
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    <Icon name="flag" size={14} color={active ? colors.white : p.color} />
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: spacing.sm }}>
            <span style={groupLabel}>Vencimiento</span>
            <div style={{ display: "flex", alignItems: "center", gap: spacing.sm, background: colors.surfaceSoft, border: `1px solid ${colors.border}`, borderRadius: radius.md, padding: "12px 16px", color: colors.textTertiary }}>
              <Icon name="calendar" size={18} />
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: fontFamily.body, fontSize: 16, color: colors.text }}
              />
              {dueDate ? (
                <button type="button" onClick={() => setDueDate("")} aria-label="Quitar fecha" style={{ border: "none", background: "transparent", cursor: "pointer", color: colors.textTertiary, display: "flex" }}>
                  <Icon name="close" size={16} />
                </button>
              ) : null}
            </div>
          </div>

          {error && <p style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.danger, margin: 0 }}>{error}</p>}

          <Button title={isNew ? "Crear tarea" : "Guardar cambios"} type="submit" loading={saving} style={{ marginTop: spacing.sm }} />
        </form>
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Eliminar tarea"
        message="Se eliminará esta tarea. Esta acción no se puede deshacer."
        loading={deleting}
        onConfirm={doDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

const groupLabel: React.CSSProperties = {
  fontFamily: fontFamily.body,
  fontWeight: 600,
  fontSize: 11,
  letterSpacing: 0.55,
  textTransform: "uppercase",
  color: colors.textSecondary,
};
