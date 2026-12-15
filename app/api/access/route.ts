import { NextRequest, NextResponse } from "next/server";
import { checkPassword, createAccessToken, COOKIE_NAME, TOKEN_LIFETIME_SECONDS } from "@/lib/auth";
import { recordVisit } from "@/lib/visits";
import { after } from "next/server";

export const runtime = "nodejs";

// Limit repeated password checks per warm instance. Only trust a client
// address supplied by Vercel. Do not persist addresses or attempted passwords.
const attempts = new Map<string, { count: number; until: number }>();
function retryAfter(address: string) {
  const now = Date.now();
  const window = attempts.get(address);
  if (window && window.until > now) {
    if (window.count >= 10) return Math.ceil((window.until - now) / 1000);
    window.count++;
  } else {
    if (attempts.size >= 2048) {
      const oldest = attempts.keys().next().value;
      if (oldest) attempts.delete(oldest);
    }
    attempts.set(address, { count: 1, until: now + 60000 });
  }
  return 0;
}

export async function POST(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return new NextResponse(null, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new NextResponse(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > 2048) return new NextResponse(null, { status: 413 });
  const body = await request.text();
  if (body.length > 2048) return new NextResponse(null, { status: 413 });
  let password: unknown;
  let acknowledged: unknown;
  try { ({ password, acknowledged } = JSON.parse(body)); } catch { return new NextResponse(null, { status: 400 }); }
  if (typeof password !== "string" || !password || password.length > 256) return new NextResponse(null, { status: 400 });
  if (acknowledged !== true) return new NextResponse(null, { status: 400 });
  const address = process.env.VERCEL === "1" && request.headers.get("x-vercel-forwarded-for");
  const wait = address && retryAfter(address);
  if (wait) return new NextResponse(null, { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(wait) } });
  if (!await checkPassword(password)) return new NextResponse(null, { status: 401, headers: { "Cache-Control": "no-store" } });
  if (address) attempts.delete(address);
  const token = await createAccessToken();
  if (!token) return new NextResponse(null, { status: 503 });
  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.VERCEL === "1" || request.nextUrl.protocol === "https:", sameSite: "lax", path: "/", maxAge: TOKEN_LIFETIME_SECONDS });
  after(async () => {
    try { await recordVisit(request, true); }
    catch { console.error("Could not record portfolio unlock."); }
  });
  return response;
}
