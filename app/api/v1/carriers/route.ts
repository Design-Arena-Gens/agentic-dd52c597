import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { bad, handle, ok } from "@/lib/http";

export const GET = handle(async () => ok(db.listCarriers()));

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  if (!body.name) return bad("name is required");
  const created = db.createCarrier({
    name: String(body.name),
    modes: body.modes || [],
    api_credentials: body.api_credentials || undefined,
    rate_cards: body.rate_cards || [],
    performance_metrics: body.performance_metrics || undefined,
    custom: body.custom || undefined,
  });
  return ok(created, 201);
});
