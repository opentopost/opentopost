import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { PAGES, pageMetadata, SITE } from "@/lib/site";
import { Vignette, type VignetteName } from "@/components/marketing/vignettes";
import { PageHero } from "@/components/marketing/sections";
import { Container, FinalCta, MarketingShell, StartButtons } from "@/components/marketing/shell";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = pageMetadata("howItWorks");

const STEPS: { eyebrow: string; title: string; body: string; vignette: VignetteName }[] = [
  {
    eyebrow: "Every day",
    title: "Your work, read for you",
    body: "Connect GitHub, Linear, Notion, or Google Docs, paste notes, or record a two-minute voice note about your week. opentopost reads the last 14 days and pulls out what is worth a post, and every fact keeps the exact line it came from. Ideas are ranked by what you said you want to be known for and who you want to reach.",
    vignette: "moments",
  },
  {
    eyebrow: "When you pick one",
    title: "A draft that cites its sources",
    body: "Your best idea is already drafted when you open the app: three opening lines and a full post. Every claim links to the line that supports it, and anything with no source is flagged before you can post. Ask for a change in one sentence.",
    vignette: "draft",
  },
  {
    eyebrow: "Always learning",
    title: "A voice that sounds like you",
    body: "Paste a few of your posts, link an article, upload a screenshot, or talk for a minute. opentopost writes down how you write and updates it every time you edit a draft, so the next one needs fewer changes.",
    vignette: "voice",
  },
  {
    eyebrow: "On schedule",
    title: "Posted to your LinkedIn",
    body: "Approve a draft and it goes out on your LinkedIn at the time you pick, with a tracked link. You can also let drafts where every claim has a source schedule themselves.",
    vignette: "calendar",
  },
  {
    eyebrow: "Every Friday",
    title: "What each post brought you",
    body: "Results shows the clicks on every post. When a post leads to a DM, a call, an offer, or a client, log it and tie it to the post. Every Friday an email shows what you posted, what it did, and what is ready for next week.",
    vignette: "results",
  },
];

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
        { "@type": "ListItem", position: 2, name: "How it works", item: `${SITE.url}${PAGES.howItWorks.path}` },
      ],
    },
  ],
};

export default function HowItWorks() {
  return (
    <MarketingShell>
      <JsonLd data={STRUCTURED_DATA} />
      <Container>
        <PageHero
          eyebrow="How it works"
          title="From the work you did to a post that brings something back"
          body="opentopost removes what stops you from posting: finding something to say, writing it, making sure it is true, and knowing whether it worked."
        >
          <StartButtons />
        </PageHero>
      </Container>
      <section className="pb-8">
        <Container className="flex flex-col gap-4">
          {STEPS.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-6 overflow-hidden rounded-card border border-line p-4 md:gap-8 md:p-8">
              <div className="grid gap-3 px-2 md:grid-cols-2 md:gap-10 md:px-0">
                <div className="flex flex-col gap-3">
                  <Eyebrow>{`${index + 1}. ${step.eyebrow}`}</Eyebrow>
                  <h2 className="text-[28px] leading-[1.2] tracking-[-0.02em]">{step.title}</h2>
                </div>
                <p className="text-lead text-body md:self-end">{step.body}</p>
              </div>
              <Vignette name={step.vignette} />
            </div>
          ))}
        </Container>
      </section>
      <FinalCta title="See what your week was worth" body="Connect one source or record a voice note. Your first draft shows up in a few minutes." />
    </MarketingShell>
  );
}
