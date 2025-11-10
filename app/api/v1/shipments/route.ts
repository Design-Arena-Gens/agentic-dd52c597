import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { bad, handle, ok } from "@/lib/http";

export const GET = handle(async () => ok(db.listShipments()));

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  if (!body.shipment_number) return bad("shipment_number is required");
  if (!body.origin || !body.destination) return bad("origin and destination are required");
  if (!body.mode) return bad("mode is required");
  const created = db.createShipment({
    shipment_number: String(body.shipment_number),
    origin: String(body.origin),
    destination: String(body.destination),
    mode: body.mode,
    weight: body.weight ? Number(body.weight) : undefined,
    carrier: body.carrier || undefined,
    tracking: body.tracking || undefined,
    gps: body.gps || undefined,
    milestones: body.milestones || [],
    custom: body.custom || undefined,
  });
  return ok(created, 201);
});
