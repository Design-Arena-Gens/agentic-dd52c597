import { NextRequest } from "next/server";
import { bad, handle, ok } from "@/lib/http";
import { createJwt, setSessionCookie } from "@/lib/auth";

export const POST = handle(async (req: NextRequest) => {
  const body = await req.json();
  const { username, password } = body;
  if (!username || !password) return bad("username and password are required");
  // Demo auth
  const token = await createJwt({ sub: username, name: username, role: username === "admin" ? "admin" : "user" });
  await setSessionCookie(token);
  return ok({ token });
});
