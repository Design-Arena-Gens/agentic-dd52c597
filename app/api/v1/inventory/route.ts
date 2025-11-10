import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { bad, handle, ok } from "@/lib/http";

export const GET = handle(async () => ok(db.listInventory()));

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  if (!body.sku || !body.warehouse) return bad("sku and warehouse are required");
  const created = db.createInventory({
    sku: String(body.sku),
    warehouse: String(body.warehouse),
    quantity: Number(body.quantity || 0),
    cost: Number(body.cost || 0),
    reorder_point: body.reorder_point ? Number(body.reorder_point) : undefined,
    custom: body.custom || undefined,
  });
  return ok(created, 201);
});
