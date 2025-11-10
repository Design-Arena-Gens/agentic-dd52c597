"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import DataTable from "@/components/DataTable";
import EntityForm from "@/components/EntityForm";
import type { Order } from "@/lib/types";

export default function OrdersPage() {
  const qc = useQueryClient();
  const list = useQuery({ queryKey: ["orders"], queryFn: () => api.get<Order[]>("/api/v1/orders") });
  const create = useMutation({
    mutationFn: (values: any) =>
      api.post<Order>("/api/v1/orders", {
        order_number: values.order_number,
        customer_ref: values.customer_ref,
        amount: Number(values.amount || 0),
        status: values.status || "draft",
        priority: Number(values.priority || 3),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/api/v1/orders/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });

  return (
    <main className="space-y-6">
      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Create Order</h2>
        <EntityForm
          fields={[
            { name: "order_number", label: "Order Number", required: true },
            { name: "customer_ref", label: "Customer Ref" },
            { name: "amount", label: "Amount", type: "number" },
            { name: "status", label: "Status" },
            { name: "priority", label: "Priority (1-5)", type: "number" },
          ]}
          onSubmit={async (v) => create.mutateAsync(v)}
        />
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Orders</h2>
        <DataTable<Order>
          columns={[
            { key: "order_number", label: "Order #" },
            { key: "customer_ref", label: "Customer" },
            { key: "amount", label: "Amount" },
            { key: "status", label: "Status" },
            { key: "priority", label: "Priority" },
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
