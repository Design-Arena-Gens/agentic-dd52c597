"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import DataTable from "@/components/DataTable";
import EntityForm from "@/components/EntityForm";
import type { Carrier } from "@/lib/types";

export default function CarriersPage() {
  const qc = useQueryClient();
  const list = useQuery({ queryKey: ["carriers"], queryFn: () => api.get<Carrier[]>("/api/v1/carriers") });
  const create = useMutation({
    mutationFn: (values: any) =>
      api.post<Carrier>("/api/v1/carriers", {
        name: values.name,
        modes: (values.modes || "").split(",").map((s: string) => s.trim()).filter(Boolean),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["carriers"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/api/v1/carriers/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["carriers"] }),
  });

  return (
    <main className="space-y-6">
      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Add Carrier</h2>
        <EntityForm
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "modes", label: "Modes (comma-separated)" },
          ]}
          onSubmit={async (v) => create.mutateAsync(v)}
        />
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Carriers</h2>
        <DataTable<Carrier>
          columns={[
            { key: "name", label: "Name" },
            { key: "modes", label: "Modes", render: (v) => Array.isArray(v) ? v.join(", ") : "" },
          ]}
          rows={list.data || []}
          actions={(row) => (
            <button className="text-red-600" onClick={() => remove.mutate(String((row as any).id))}>Delete</button>
          )}
        />
      </section>
    </main>
  );
}
