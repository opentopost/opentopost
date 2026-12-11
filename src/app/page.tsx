import { StartCta } from "@/components/marketing/cta";
import { ArrowRight, ChartLine, KeyRound, Lightbulb, ShieldCheck, Timer, Trash2, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { IconTile } from "@/components/mark";
import { Integrations } from "@/components/marketing/integrations";
import { HeroVignette, Vignette, type VignetteName } from "@/components/marketing/vignettes";
import { Faq } from "@/components/marketing/sections";
import { Container, DEMO_URL, FinalCta, MarketingShell, REPO_URL, SectionHead } from "@/components/marketing/shell";
import { buttonClass, Check, Eyebrow } from "@/components/ui";
import { FAQ } from "@/lib/faq";
import { PERSONAL_PLANS, TEAM_PLAN } from "@/lib/pricing";
import { pageMetadata, SITE } from "@/lib/site";

const icon = (Icon: typeof ShieldCheck, size = 14) => <Icon size={size} strokeWidth={1.75} />;

export const metadata: Metadata = pageMetadata("home");

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/brand/logo-mark-512.png`,
      sameAs: [SITE.repo],
      founder: { "@type": "Person", name: SITE.creator.name, url: SITE.creator.url },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Pro", price: "19", priceCurrency: "USD" },
        { "@type": "Offer", name: "Team", price: "15", priceCurrency: "USD", description: "Per member a month, three members minimum" },
      ],
      codeRepository: SITE.repo,
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

const TOUR: { name: VignetteName; eyebrow: string; title: string; body: string; points: string[] }[] = [
  {
    name: "moments",
    eyebrow: "Your work, read for you",
    title: "Every post starts with something you actually did",
    body: "opentopost reads the places your work already lives and pulls out what is worth talking about: a fix, a launch, a number that moved, a lesson from an outage. Every fact keeps the exact line it came from.",
    points: [
      "GitHub, Linear, Notion, Google Docs, pasted notes, and voice notes",
      "Ideas ranked by what you want to be known for",
      "Numbers that are not in a source are removed",
    ],
  },
  {
    name: "draft",
    eyebrow: "Drafts in your voice",
    title: "Written the way you write, and checked line by line",
    body: "You get three opening lines and a full post, written from your own posts and voice notes. Every claim links to the line that supports it, so you know the post is true before anyone else reads it.",
    points: ["Learns from your posts, articles, screenshots, and voice notes", "Unsupported claims are flagged before you can post", "Ask for a change in one sentence"],
  },
  {
    name: "results",
    eyebrow: "What it brought you",
    title: "Likes are not the point. The DM from a hiring manager is.",
    body: "Each post goes out on your LinkedIn with a tracked link. Results shows the clicks on every post and a log of the DMs, calls, offers, and clients you tie to it, so after a few weeks you know which posts actually move your goal.",
    points: ["Clicks on every post from its tracked link", "Log a DM, call, offer, or client against the post that started it", "A recap email every Friday"],
  },
];

const TRUST = [
  { i: ShieldCheck, t: "Read-only", b: "Sources can only be read, and you choose what each one sees." },
  { i: KeyRound, t: "Encrypted keys", b: "Model keys and tokens are encrypted with AES-256-GCM." },
  { i: Timer, t: "Your retention", b: "Choose how long source text is kept. Older text is removed every day." },
  { i: Trash2, t: "Delete any time", b: "Delete your account and everything in it from Settings." },
];

export default function Home() {
  return (
    <MarketingShell>
      <JsonLd data={STRUCTURED_DATA} />

      <section className="relative overflow-hidden pt-14 md:pt-20">
        <div className="grid-faint absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container className="relative flex flex-col items-center gap-6 text-center">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pr-3 pl-1 text-[13px] text-body hover:bg-surface"
          >
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[12px] font-medium text-ink">New</span>
            Voice notes and a Results page
            <ArrowRight size={13} strokeWidth={1.75} />
          </Link>
          <h1 className="max-w-[920px] text-[42px] leading-[1.08] tracking-[-0.035em] md:text-[64px]">You shipped real things this week. Nobody knows.</h1>
          <p className="max-w-[660px] text-lead text-body">
            opentopost reads the work you already do, finds what is worth talking about, and writes LinkedIn posts in your voice with every claim linked to
            its source. Then it shows you what each post brought in.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <StartCta size="lg">Start free</StartCta>
            <a href={DEMO_URL} className={buttonClass("secondary", "lg")}>
              See the demo
            </a>
          </div>
          <p className="text-[13px] text-muted">For engineers, DevRels, designers, and technical founders.</p>
        </Container>
        <Container className="relative mt-14">
          <HeroVignette />
        </Container>
      </section>

      <section className="pt-16">
        <Container>
          <Integrations />
        </Container>
      </section>

      <section className="py-24 md:py-28">
        <Container className="flex flex-col gap-10">
          <SectionHead
            eyebrow="The problem"
            title="Your best proof is sitting in a pull request nobody outside your team will read"
            body="Hiring managers, clients, and founders look you up before they reply. They find a profile that has not changed in a year, while the fix you merged on Tuesday and the outage you closed on Friday stay in tools they cannot see. You do not lack things to say. You lack the hour it takes to say them."
          />
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {[
              { i: Lightbulb, t: "No blank page", b: "Ideas come from your own week, ranked by what you want to be known for and who you want to reach." },
              { i: ShieldCheck, t: "Nothing made up", b: "Drafts use only facts from your sources. Every claim links to the line that supports it." },
              { i: ChartLine, t: "No guessing", b: "Clicks on every post, and a log of the DMs, calls, and offers each one brought you." },
            ].map((item) => (
              <div key={item.t} className="flex flex-col gap-3 bg-canvas p-6 md:p-8">
                <IconTile tone="accent" size={32}>
                  {icon(item.i)}
                </IconTile>
                <h3 className="text-[20px] tracking-[-0.01em]">{item.t}</h3>
                <p className="text-[14px] leading-relaxed text-body">{item.b}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 md:pb-28">
        <Container className="flex flex-col gap-24">
          {TOUR.map((step, index) => (
            <div key={step.name} className={`grid grid-cols-1 items-center gap-10 ${index % 2 ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"}`}>
              <div className={`flex min-w-0 flex-col gap-5 ${index % 2 ? "lg:order-2" : ""}`}>
                <Eyebrow>{step.eyebrow}</Eyebrow>
                <h2 className="text-[30px] leading-[1.15] tracking-[-0.02em] md:text-[36px]">{step.title}</h2>
                <p className="text-lead text-body">{step.body}</p>
                <ul className="flex flex-col gap-2.5">
                  {step.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] text-ink">
                      <Check className="mt-1 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`min-w-0 ${index % 2 ? "lg:order-1" : ""}`}>
                <Vignette name={step.name} />
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="pb-24 md:pb-28">
        <Container className="flex flex-col gap-10">
          <SectionHead
            eyebrow="Your work stays yours"
            title="It reads your private work, so it is built to keep it private"
            body="opentopost only reads what you connect, never writes back to your tools, and never posts without your say."
            tone="sky"
          />
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((item) => (
              <div key={item.t} className="flex flex-col gap-3 bg-canvas p-6">
                <span className="inline-flex size-8 items-center justify-center rounded-control border border-line bg-surface text-ink">{icon(item.i)}</span>
                <h3 className="text-[16px] font-medium">{item.t}</h3>
                <p className="text-[14px] leading-relaxed text-body">{item.b}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/security" className={buttonClass("secondary", "md")}>
              Read the security overview
            </Link>
          </div>
        </Container>
      </section>

      <section className="pb-24 md:pb-28">
        <Container className="flex flex-col gap-10">
          <SectionHead
            eyebrow="Pricing"
            title="Free with your own key. $19 a month and we run the models."
            body="Both plans read your work, write in your voice, check every claim, post on schedule, and show what each post brought you."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {PERSONAL_PLANS.map((plan) => (
              <Link
                key={plan.id}
                href="/pricing"
                className={`flex flex-col gap-3 rounded-card border p-6 transition-colors hover:bg-surface ${plan.id === "pro" ? "border-ink" : "border-line"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[18px] font-medium">{plan.name}</h3>
                  {plan.id === "pro" && <span className="rounded-[4px] bg-ink px-1.5 py-0.5 text-[11px] font-medium text-white">Most people</span>}
                </div>
                <p>
                  <span className="text-[32px] tracking-[-0.03em]">{plan.price}</span> <span className="text-[13px] text-muted">{plan.period}</span>
                </p>
                <p className="text-[14px] text-body">{plan.who}</p>
              </Link>
            ))}
          </div>
          <Link href="/pricing#teams" className="flex items-center gap-3 rounded-card border border-line bg-sky/30 px-5 py-4 text-[14px] text-body hover:bg-sky/50">
            <Users size={16} strokeWidth={1.75} className="shrink-0 text-ink" />
            <span className="min-w-0 flex-1">
              <span className="font-medium text-ink">Posting as a team?</span> {TEAM_PLAN.name} adds members, review before posting, and Slack, at {TEAM_PLAN.price}{" "}
              {TEAM_PLAN.period}.
            </span>
            <ArrowRight size={14} strokeWidth={1.75} className="shrink-0" />
          </Link>
        </Container>
      </section>

      <section className="pb-8">
        <Container className="flex flex-col gap-10">
          <div className="grid gap-4 md:grid-cols-2 md:items-end">
            <h2 className="text-[32px] leading-[1.2] tracking-[-0.02em] md:text-title">Questions</h2>
            <p className="text-lead text-body">
              More questions? Open an issue on{" "}
              <a href={`${REPO_URL}/issues`} className="underline decoration-accent decoration-dotted underline-offset-4">
                GitHub
              </a>
              {SITE.contactEmail ? (
                <>
                  {" "}or email{" "}
                  <a href={`mailto:${SITE.contactEmail}`} className="underline decoration-accent decoration-dotted underline-offset-4">
                    {SITE.contactEmail}
                  </a>
                </>
              ) : null}
              .
            </p>
          </div>
          <Faq items={FAQ.slice(0, 7)} />
        </Container>
      </section>

      <FinalCta
        title="Your week already happened"
        body="Connect GitHub, or record a two-minute voice note about what you worked on. Your first draft is ready in a few minutes."
      />
    </MarketingShell>
  );
}
