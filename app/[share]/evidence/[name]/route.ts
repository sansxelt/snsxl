import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { isReviewerLink, reviewedImages } from "@/lib/reviewer";

export const runtime = "nodejs";

const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const unavailable = () => new Response(null, { status: 404, headers });

export async function GET(_request: Request, { params }: { params: Promise<{ share: string; name: string }> }) {
  const { share, name } = await params;
  const image = reviewedImages.get(name);
  if (!isReviewerLink(share) || !image) return unavailable();

  try {
    const source = await readFile(join(process.cwd(), "assets", "evidence", name));
    if (createHash("sha256").update(source).digest("hex") !== image.sha256) return unavailable();
    const input = sharp(source);
    const { width, height } = await input.metadata();
    if (!width || !height || image.masks.some(([x,y,w,h]) => x < 0 || y < 0 || x+w > width || y+h > height)) {
      return unavailable();
    }
    if (image.masks.length) {
      input.composite(image.masks.map(([left, top, width, height]) => ({
        left, top, input: { create: { width, height, channels: 3, background: "#111111" } },
      })));
    }
    // Flatten the masks and strip metadata before sending anything to the browser.
    const png = await input.png().toBuffer();
    return new Response(new Uint8Array(png), { headers: { ...headers, "Content-Type": "image/png" } });
  } catch {
    return unavailable();
  }
}
