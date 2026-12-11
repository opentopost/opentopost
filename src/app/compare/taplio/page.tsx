import type { Metadata } from "next";
import { ComparePage } from "@/components/marketing/compare-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("compareTaplio");

export default function CompareTaplio() {
  return (
    <ComparePage
      page="compareTaplio"
      rival="Taplio"
      intro="Taplio helps you write, schedule, and grow on LinkedIn, with ideas drawn from viral posts. opentopost starts from the work you actually did: it reads your GitHub, Linear, Notion, and notes, writes posts in your voice with every claim linked to its source, and shows what each post brought you."
      rows={[
        { label: "Built for", cells: ["People who ship: engineers, DevRels, designers, technical founders", "Creators and founders growing on LinkedIn"] },
        { label: "Where ideas come from", cells: ["Your GitHub, Linear, Notion, Google Docs, notes, and voice notes", "A database of viral posts and your own prompts"] },
        { label: "Claims linked to a source", cells: [true, false] },
        { label: "Ideas ranked by your goal", note: "What you want to be known for, and who you want to reach", cells: [true, "Not listed"] },
        { label: "Scheduling", cells: [true, true] },
        { label: "Clicks per post from a tracked link", cells: [true, "Not listed"] },
        { label: "Log of DMs, calls, and offers per post", cells: [true, "Not listed"] },
        { label: "Engagement and lead outreach tools", cells: [false, "Growth and Pro plans"] },
        { label: "Price", cells: ["Free with your own key. Pro $19 a month", "$39 to $199 a month"] },
      ]}
      pickThem={[
        "You want ideas from what is already working on LinkedIn",
        "You want engagement and lead outreach tools inside LinkedIn",
        "You already know what to post and need scheduling",
      ]}
      pickUs={[
        "You ship real work every week and never find the hour to post about it",
        "You want every claim checked against what you actually did",
        "You want to see which posts brought DMs, calls, and offers, not only likes",
        "You want it free with your own model key",
      ]}
      checked="11 December 2026"
      sources={[{ label: "Taplio's pricing page", href: "https://taplio.com/blog/taplio-pricing" }]}
    />
  );
}
