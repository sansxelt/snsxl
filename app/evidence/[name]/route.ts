import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hasPortfolioAccess } from "@/lib/session";

const files = new Set(["stanford.webp", "linkedin-summer-2026.webp", "linkedin-october-2026.webp", "yc-email.webp", "evade-role.jpg", "tiny-lab-thumbnail.jpg", "quataun-role.jpg", "secretverse-role.jpg", "tiny-lab-role.jpg", "roblox-templates.png"]);
export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!files.has(name) || !await hasPortfolioAccess()) {
    return new Response(null, { status: 404, headers: { "Cache-Control": "private, no-store" } });
  }
  const file = await readFile(join(process.cwd(), "assets", "evidence", name));
  return new Response(new Uint8Array(file), {
    headers: { "Content-Type": name.endsWith(".png") ? "image/png" : name.endsWith(".jpg") ? "image/jpeg" : "image/webp", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
  });
}
