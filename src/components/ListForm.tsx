"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createList } from "@/services/lists/createList";
import { updateList } from "@/services/lists/updateList";
import { getLists } from "@/services/lists/getLists";
import { AppHeader, Button, Field } from "@/components/kit";
import { colors, fontFamily, radius, spacing } from "@/lib/tokens";

// Pantalla compartida por crear (/list/new) y editar (/list/[id]/edit),
// igual que ListFormScreen del móvil.
export function ListForm({ listId }: { listId?: string }) {
  const router = useRouter();
  const isEdit = !!listId;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const lists = await getLists();
        const found = lists.find((l) => l.id === listId);
        if (found) {
          setTitle(found.title);
          setDescription(found.description);
          setVisibility(found.visibility);
        }
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, [isEdit, listId]);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Ponle un título a la lista.");
      return;
    }
    setError(null);
    setSaving(true);
    try {
      if (isEdit) {
        await updateList({ id: listId!, title: title.trim(), description: description.trim(), visibility });
      } else {
        await createList({ title: title.trim(), description: description.trim(), visibility });
      }
      router.back();
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: colors.background }}>
      <AppHeader variant="back" title={isEdit ? "Editar lista" : "Nueva lista"} />

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: spacing.section }}>
          <span className="page-spinner" />
        </div>
      ) : (
        <form onSubmit={onSave} style={{ padding: `${spacing.lg}px ${spacing.screenX}px`, display: "flex", flexDirection: "column", gap: spacing.xl }}>
          <Field label="Título" placeholder="Ej. Cálculo II" value={title} onChange={setTitle} />
          <Field label="Descripción" placeholder="Detalles de la lista…" value={description} onChange={setDescription} multiline />

          <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: spacing.md, background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: radius.md, padding: spacing.lg, cursor: "pointer" }}>
            <div>
              <div style={{ fontFamily: fontFamily.body, fontWeight: 600, fontSize: 15, color: colors.text }}>Lista pública</div>
              <div style={{ fontFamily: fontFamily.body, fontSize: 13, color: colors.textTertiary }}>Otros usuarios podrán verla.</div>
            </div>
            <input type="checkbox" checked={visibility} onChange={(e) => setVisibility(e.target.checked)} style={{ width: 20, height: 20, accentColor: colors.brand }} />
          </label>

          {error && <p style={{ fontFamily: fontFamily.body, fontSize: 14, color: colors.danger, margin: 0 }}>{error}</p>}

          <Button title={isEdit ? "Guardar cambios" : "Crear lista"} type="submit" loading={saving} />
        </form>
      )}
    </div>
  );
}
