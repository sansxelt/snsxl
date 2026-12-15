import { notFound } from "next/navigation";
import { isReviewerLink, reviewedImages } from "@/lib/reviewer";
import { portfolioMarkup } from "../portfolio-markup";
import Presentation from "../Presentation";
import Scene from "../Scene";

export const dynamic = "force-dynamic";
export const metadata = { title: "Portfolio review" };

// Transform only the site's own server-side template. Never pass the full
// template to a client component or grant access to the original files.
function reviewCopy(share: string) {
  const html = portfolioMarkup
    .replace("{{AGE_LINE}} I’ve", "I’ve")
    .replace("my sixteenth birthday, October 21, 2026,", "a day in October 2026")
    .replace(/<p class="body r">Born in Mountain View;[\s\S]*?<\/p>/, '<p class="body r">Based in Northern California.</p>')
    .replace(/<p class="body r"><a href="https:\/\/www\.linkedin\.com\/in\/beamed\/details\/education\/"[\s\S]*?<\/p>/, "")
    .replace(/<p class="body r">LinkedIn suspended[\s\S]*?<\/p>/, "")
    .replace("Launch figures reported in my LinkedIn post.", "Launch figures from my original post.")
    .replaceAll("Game templates shared on LinkedIn", "Game templates")
    .replace("LinkedIn media panel showing ", "Gallery showing ")
    .replace(/Quality Assurance Manager, Do Big Studios<\/b><span>Transferred from Quataun\./, "Worked with developers affiliated with Do Big Studios</b><span>")
    .replace(/<a class="topbar-cta"[^>]*>Contact<\/a>/, '<a class="topbar-cta" href="#projects">Projects</a>')
    .replace('<div class="slide center last">', '<div class="slide center last" id="projects">')
    .replace("Get in touch.", "Explore my work.")
    .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g, figure => {
      const match = figure.match(/src="\/evidence\/([^"]+)"/);
      return match && !reviewedImages.has(match[1]) ? "" : figure;
    })
    .replace(/<a\b([^>]*)href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (link, attrs: string, url: string, _after, body: string) => {
      if (url.startsWith("/evidence/")) {
        const name = url.slice("/evidence/".length);
        if (!reviewedImages.has(name)) return "";
        return link.replaceAll(url, `/${share}/evidence/${name}`).replace("Open original", "View review copy");
      }
      if (url.startsWith("mailto:") || url.startsWith("https://create.roblox.com/talent/creators/") ||
          url === "https://x.com/nishanthdasari" || url === "https://github.com/sansxelt") return "";
      if (url.includes("linkedin.com/")) {
        // Keep the text of inline job titles, discard standalone contact links.
        return attrs.includes("class=") || body.includes("↗") ? "" : body;
      }
      return link;
    })
    .replace(/yksansxel|Tw1/gi, "account name redacted")
    .replace(/<div class="proof-links[^"]*">\s*<\/div>/g, "");

  // A future edit to the private template must not expose contact details
  // or unreviewed originals through any of the old links.
  if (/linkedin|mailto:|[\w.+-]+@[\w.-]+\.[a-z]+|Folsom|Vista del Lago|(?:href|src)="\/evidence\//i.test(html)) {
    throw new Error("Review copy contains private material");
  }
  return html;
}

export default async function Review({ params }: { params: Promise<{ share: string }> }) {
  const { share } = await params;
  if (!isReviewerLink(share)) notFound();
  return <><Scene /><div dangerouslySetInnerHTML={{ __html: reviewCopy(share) }} /><Presentation /></>;
}
