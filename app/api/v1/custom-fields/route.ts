import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { bad, handle, ok } from "@/lib/http";

export const GET = handle(async () => ok(db.listCustomFields()));

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  if (!body.entity || !body.key || !body.type) return bad("entity, key, type are required");
  const created = db.upsertCustomField({ entity: body.entity, key: body.key, type: body.type });
  return ok(created, 201);
});

export const PUT = handle(async (req: NextRequest) => {
  const body = await req.json();
  if (!body.id) return bad("id is required");
  const updated = db.upsertCustomField(body);
  return ok(updated);
});
