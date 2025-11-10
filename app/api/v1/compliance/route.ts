import { NextRequest } from "next/server";
import { handle, ok, bad } from "@/lib/http";

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  const { mode, shipmentId } = body;
  if (!mode || !shipmentId) return bad("mode and shipmentId are required");
  const requirements = {
    air: ["Air Waybill", "Security Declaration"],
    sea: ["Bill of Lading", "VGM Certificate"],
    rail: ["Rail Consignment Note"],
    road: ["CMR Note"],
  } as const;
  const docs = (requirements as any)[mode] || [];
  const result = docs.map((d: string) => ({ name: d, status: "valid" }));
  return ok({ shipmentId, mode, checks: result });
});
