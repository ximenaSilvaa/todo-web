"use client";

import { useParams } from "next/navigation";
import { ListForm } from "@/components/ListForm";

export default function EditListPage() {
  const params = useParams<{ id: string }>();
  return <ListForm listId={params.id} />;
}
