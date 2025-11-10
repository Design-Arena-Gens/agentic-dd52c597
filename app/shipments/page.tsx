"use client";
import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import DataTable from "@/components/DataTable";
import EntityForm from "@/components/EntityForm";
import type { Shipment } from "@/lib/types";

export default function ShipmentsPage() {
  const qc = useQueryClient();
  const list = useQuery({ queryKey: ["shipments"], queryFn: () => api.get<Shipment[]>("/api/v1/shipments") });
  const create = useMutation({
    mutationFn: (values: any) =>
      api.post<Shipment>("/api/v1/shipments", {
        shipment_number: values.shipment_number,
        origin: values.origin,
        destination: values.destination,
        mode: values.mode,
        weight: Number(values.weight || 0),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["shipments"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/api/v1/shipments/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["shipments"] }),
  });

  const [trackingLog, setTrackingLog] = useState<string[]>([]);
  const evtRef = useRef<EventSource | null>(null);
  useEffect(() => {
    return () => {
      evtRef.current?.close();
    };
  }, []);

  function startTracking(id: string) {
    evtRef.current?.close();
    const es = new EventSource(`/api/v1/shipments/track?id=${id}`);
    evtRef.current = es;
    setTrackingLog([]);
    es.onmessage = (ev) => {
      const payload = JSON.parse(ev.data);
      setTrackingLog((l) => [
        `${new Date(payload.at).toLocaleTimeString()} ? lat:${payload.lat.toFixed(4)} lng:${payload.lng.toFixed(4)}`,
        ...l,
      ]);
    };
  }

  const optimize = useMutation({
    mutationFn: () => api.post<{ assignments: Array<{ shipmentId: string; carrierId: string | null }> }>("/api/v1/optimization", {}),
    onSuccess: (res) => alert(`Optimized ${res.assignments.length} shipments`),
  });

  return (
    <main className="space-y-6">
      <section className="rounded border bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-medium">Create Shipment</h2>
          <button className="rounded bg-blue-600 px-3 py-1 text-white" onClick={() => optimize.mutate()}>Run Optimization</button>
        </div>
        <EntityForm
          fields={[
            { name: "shipment_number", label: "Shipment Number", required: true },
            { name: "origin", label: "Origin", required: true },
            { name: "destination", label: "Destination", required: true },
            { name: "mode", label: "Mode (air/sea/rail/road)", required: true },
            { name: "weight", label: "Weight (kg)", type: "number" },
          ]}
          onSubmit={async (v) => create.mutateAsync(v)}
        />
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Shipments</h2>
        <DataTable<Shipment>
          columns={[
            { key: "shipment_number", label: "Shipment #" },
            { key: "origin", label: "Origin" },
            { key: "destination", label: "Destination" },
            { key: "mode", label: "Mode" },
            { key: "weight", label: "Weight" },
          ]}
          rows={list.data || []}
          actions={(row) => (
            <div className="space-x-3">
              <button className="text-blue-600" onClick={() => startTracking(String((row as any).id))}>Track</button>
              <button className="text-red-600" onClick={() => remove.mutate(String((row as any).id))}>Delete</button>
            </div>
          )}
        />
        <div className="mt-4 rounded border bg-slate-50 p-3 text-xs">
          <div className="mb-2 font-semibold">Tracking Stream</div>
          <ul className="space-y-1">
            {trackingLog.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
