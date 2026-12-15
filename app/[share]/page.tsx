import { notFound } from "next/navigation";
import { isReviewerLink } from "@/lib/reviewer";
import Portfolio from "../Portfolio";

export const dynamic = "force-dynamic";
export const metadata = { title: "Portfolio review" };

export default async function Review({ params }: { params: Promise<{ share: string }> }) {
  const { share } = await params;
  if (!isReviewerLink(share)) notFound();
  return <Portfolio share={share} />;
}
