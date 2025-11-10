"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import DataTable from "@/components/DataTable";
import EntityForm from "@/components/EntityForm";
import type { InventoryItem } from "@/lib/types";

export default function InventoryPage() {
  const qc = useQueryClient();
  const list = useQuery({ queryKey: ["inventory"], queryFn: () => api.get<InventoryItem[]>("/api/v1/inventory") });
  const create = useMutation({
    mutationFn: (values: any) =>
      api.post<InventoryItem>("/api/v1/inventory", {
        sku: values.sku,
        warehouse: values.warehouse,
        quantity: Number(values.quantity || 0),
        cost: Number(values.cost || 0),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["inventory"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/api/v1/inventory/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["inventory"] }),
  });

  return (
    <main className="space-y-6">
      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Add Inventory</h2>
        <EntityForm
          fields={[
            { name: "sku", label: "SKU", required: true },
            { name: "warehouse", label: "Warehouse", required: true },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "cost", label: "Cost", type: "number" },
          ]}
          onSubmit={async (v) => create.mutateAsync(v)}
        />
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Inventory</h2>
        <DataTable<InventoryItem>
          columns={[
            { key: "sku", label: "SKU" },
            { key: "warehouse", label: "Warehouse" },
            { key: "quantity", label: "Qty" },
            { key: "cost", label: "Cost" },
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
