import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { bad, handle, ok } from "@/lib/http";

export const GET = handle(async (_req: NextRequest, { params }: any) => {
  const item = db.getCarrier(params.id);
  if (!item) return bad("Not found", "NOT_FOUND", 404);
  return ok(item);
});

export const PUT = handle(async (req: NextRequest, { params }: any) => {
  const body = await req.json();
  const updated = db.updateCarrier(params.id, body);
  if (!updated) return bad("Not found", "NOT_FOUND", 404);
  return ok(updated);
});

export const DELETE = handle(async (_req: NextRequest, { params }: any) => {
  const okDel = db.deleteCarrier(params.id);
  if (!okDel) return bad("Not found", "NOT_FOUND", 404);
  return ok({ id: params.id });
});
