import AccessGate from "./AccessGate";
import { hasPortfolioAccess } from "@/lib/session";
import { portfolioMarkup } from "./portfolio-markup";
import Presentation from "./Presentation";
import Scene from "./Scene";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await hasPortfolioAccess()
    ? { title: "Nishanth Dasari | Portfolio", description: "Founder and CEO of Vraelis, building identity and provenance for physical AI." }
    : { title: "Private portfolio", description: "A password is required to view this portfolio." };
}

function ageLine(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const value = (key: string) => Number(parts.find(p => p.type === key)?.value);
  const birthdayPassed = value("month") > 10 || (value("month") === 10 && value("day") >= 21);
  const age = value("year") - 2010 - (birthdayPassed ? 0 : 1);
  return `I’m ${age}.`;
}

export default async function Home() {
  if (!await hasPortfolioAccess()) return <AccessGate />;
  return <><Scene /><div dangerouslySetInnerHTML={{ __html: portfolioMarkup.replace("{{AGE_LINE}}", ageLine()) }} /><Presentation /></>;
}
