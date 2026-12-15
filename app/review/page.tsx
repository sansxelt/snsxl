import type { Metadata } from "next";
import { hasPortfolioAccess } from "@/lib/session";
import AccessGate from "../AccessGate";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { portfolioMarkup } from "../portfolio-markup";
import Presentation from "../Presentation";
import Scene from "../Scene";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return { title: await hasPortfolioAccess() ? "Nishanth Dasari | Portfolio" : "Private portfolio" };
}

type Box = [number,number,number,number];
async function evidence(name: string, boxes: Box[] = []) {
  try {
    const source = await readFile(join(process.cwd(), "assets", "evidence", name));
    const input = sharp(source);
    if (boxes.length) {
      const {width,height} = await input.metadata();
      if (!width || !height || boxes.some(([x,y,w,h]) => x<0 || y<0 || x+w>width || y+h>height)) return null;
      const overlays = boxes.map(([left,top,width,height]) => ({
        left, top, input: { create: { width,height,channels:3 as const,background:"#111111" } }
      }));
      const output = await input.composite(overlays).png().toBuffer();
      return "data:image/png;base64,"+output.toString("base64");
    }
    return "data:image/png;base64,"+(await input.png().toBuffer()).toString("base64");
  } catch { return null; } // Never fall back to unredacted originals.
}

const approved: Record<string, Box[]> = {
  "quataun-role.jpg": [[63,200,37,13],[63,213,43,12]],
  "secretverse-role.jpg": [[63,194,40,14],[63,208,43,12]],
  "evade-role.jpg": [[50,58,64,19]],
  "tiny-lab-role.jpg": [[360,783,196,54],[360,843,225,48]],
  "roblox-templates.png": [],
  "stanford.webp": [],
};

function ageLine(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const value = (key: string) => Number(parts.find(p => p.type === key)?.value);
  const birthdayPassed = value("month") > 10 || (value("month") === 10 && value("day") >= 21);
  return "I’m " + (value("year") - 2010 - (birthdayPassed ? 0 : 1)) + ".";
}

export default async function Review() {
  if (!await hasPortfolioAccess()) return <AccessGate />;

  // Keep the review copy redacted even for authenticated readers.
  const images = new Map(await Promise.all(Object.entries(approved).map(async ([name, boxes]) =>
    [name, await evidence(name, boxes)] as const)));
  let html = portfolioMarkup.replace("{{AGE_LINE}}", ageLine())
    .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g, figure => {
      const match = figure.match(/src="\/evidence\/([^"]+)"/);
      return match && !images.get(match[1]) ? "" : figure;
    })
    .replace(/<a\b[^>]*href="\/evidence\/([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (link, name: string) => {
      const image = images.get(name);
      if (!image) return "";
      return link.replace('href="/evidence/' + name + '"', 'href="' + image + '" download="review-evidence.png"')
        .replace('target="_blank"', '')
        .replace('src="/evidence/' + name + '"', 'src="' + image + '"');
    })
    .replace(/\b(?:href|src)="\/evidence\/[^"]+"/g, 'href="#proof"')
    .replace(/yksansxel|Tw1/gi, "account name redacted")
    .replace(/Open original ↗/g, "Download review copy ↗")
    .replace(/<p class="body r">Born in Mountain View; raised in Northern California\. I live in Folsom now\.<\/p>/, '<p class="body r">Based in Northern California.</p>')
    .replace(/<p class="body r"><a href="https:\/\/www\.linkedin\.com\/in\/beamed\/details\/education\/"[\s\S]*?<\/p>/, '<p class="body r">High school student and founder.</p>')
    .replace(/Quality Assurance Manager, Do Big Studios<\/b><span>Transferred from Quataun\./, "Worked with developers affiliated with Do Big Studios</b><span>")
    .replace(/(\s*<a class="evidence evidence-email[^>]*>[\s\S]*?<\/a>)/g, "");
  // Keep a legacy reviewer section alias and all existing section anchors.
  return <><Scene /><div dangerouslySetInnerHTML={{ __html: html }} /><Presentation /></>;
}
