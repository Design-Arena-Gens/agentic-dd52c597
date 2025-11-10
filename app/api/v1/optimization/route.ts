import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { handle, ok, bad } from "@/lib/http";
import type { Carrier, Shipment } from "@/lib/types";

function scoreShipmentCarrier(shipment: Shipment, carrier: Carrier) {
  const supportsMode = carrier.modes.includes(shipment.mode);
  if (!supportsMode) return -Infinity;
  const rate = carrier.rate_cards?.find((r) => r.mode === shipment.mode);
  const base = rate?.base ?? 100;
  const perKg = rate?.perKg ?? 0.5;
  const weight = shipment.weight ?? 1;
  const cost = base + perKg * weight;
  const onTime = carrier.performance_metrics?.onTimeRate ?? 0.9;
  const priorityWeight = 1; // demo constant
  return -cost + onTime * 50 + priorityWeight;
}

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  const shipmentIds: string[] = body.shipmentIds || db.listShipments().map((s) => s.id);
  const shipments = db.listShipments().filter((s) => shipmentIds.includes(s.id));
  if (shipments.length === 0) return bad("No shipments to optimize");
  const carriers = db.listCarriers();
  const assignments = shipments.map((s) => {
    const best = carriers
      .map((c) => ({ c, score: scoreShipmentCarrier(s, c) }))
      .sort((a, b) => b.score - a.score)[0]?.c;
    return { shipmentId: s.id, carrierId: best?.id || null };
  });
  return ok({ assignments });
});
