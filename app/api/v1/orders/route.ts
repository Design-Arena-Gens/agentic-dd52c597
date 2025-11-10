import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { bad, handle, ok } from "@/lib/http";

export const GET = handle(async () => {
  return ok(db.listOrders());
});

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  if (!body.order_number) return bad("order_number is required");
  const created = db.createOrder({
    order_number: String(body.order_number),
    customer_ref: body.customer_ref || undefined,
    amount: Number(body.amount || 0),
    status: (body.status as any) || "draft",
    priority: Number(body.priority || 3) as any,
    dates: { created: new Date().toISOString(), required: body.required || undefined },
    custom: body.custom || undefined,
  });
  return ok(created, 201);
});
