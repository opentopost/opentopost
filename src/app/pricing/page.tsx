import { StartCta } from "@/components/marketing/cta";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Faq, PageHero } from "@/components/marketing/sections";
import { Container, FinalCta, MarketingShell } from "@/components/marketing/shell";
import { buttonClass, Check, Eyebrow } from "@/components/ui";
import { PERSONAL_PLANS, TEAM_PLAN } from "@/lib/pricing";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pricing");

// Until Kinde Billing is connected to Stripe, paid plans are sold by email and set up by hand.
const MANUAL_BILLING = process.env.NEXT_PUBLIC_KINDE_BILLING !== "on";

const PRICING_FAQ = [
  {
    q: "Is there a free plan?",
    a: "Yes. The Free plan costs nothing with your own model key. Your provider bills you for the model calls, and Gemini has a free tier.",
  },
  {
    q: "What does Pro add?",
    a: "We run the models, so you need no API key, and your work is scanned every day instead of once a week, with more sources and more extra scans. Everything else is the same: posts in your voice, claim checks, scheduling, Results, and the Friday email.",
  },
  {
    q: "Can I use my own model key on Pro?",
    a: "Yes. Add your own key in settings and the price stays the same. You pay for the workflow, not for the model calls.",
  },
  {
    q: "What happens if I use up the included AI?",
    a: "opentopost tells you, and nothing is deleted. Add your own model key to keep going, or wait until the first of the month.",
  },
  ...(MANUAL_BILLING
    ? [
        {
          q: "How do I pay?",
          a: "While we onboard our first users, email us for Pro and we send an invoice. Your plan turns on as soon as it is paid.",
        },
      ]
    : []),
  {
    q: "Can I cancel?",
    a: "Yes, at any time. Your plan stays active until the end of the period you paid for, then you move to the Free plan and keep everything.",
  },
  {
    q: "How does Team pricing work?",
    a: "Team costs $15 per member a month, with three members minimum, so it starts at $45 a month. It adds members, review before posting, company rules, the company page, Slack, and signup tracking.",
  },
];

export default function Pricing() {
  return (
    <MarketingShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: PRICING_FAQ.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <Container>
        <PageHero
          eyebrow="Pricing"
          title="Free with your own key. $19 a month and we run the models."
          body="Both plans read your work, write in your voice, check every claim against its source, post on schedule, and show what each post brought you. Pro runs the models for you and scans every day."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {PERSONAL_PLANS.map((plan) => (
            <article key={plan.id} className={`flex flex-col overflow-hidden rounded-card border ${plan.id === "pro" ? "border-ink" : "border-line"}`}>
              <div className={`flex flex-col gap-1 border-b border-line p-6 ${plan.tone}`}>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[22px] tracking-[-0.01em]">{plan.name}</h2>
                  {plan.id === "pro" && <span className="rounded-[4px] bg-ink px-1.5 py-0.5 text-[12px] font-medium text-white">Most people</span>}
                </div>
                <p className="text-[14px] text-body">{plan.who}</p>
              </div>
              <div className="flex flex-1 flex-col gap-6 bg-surface/60 p-6">
                <div className="flex flex-col justify-end gap-1 md:min-h-[72px]">
                  <div className="flex items-end gap-2">
                    <span className="text-[44px] leading-none tracking-[-0.03em]">{plan.price}</span>
                    {plan.period && <span className="pb-1 text-[13px] text-muted">{plan.period}</span>}
                  </div>
                  {plan.yearly && <p className="text-[13px] text-muted">or {plan.yearly}</p>}
                </div>
                {plan.id === "pro" && MANUAL_BILLING && SITE.contactEmail ? (
                  <a
                    href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("opentopost Pro plan")}&body=${encodeURIComponent("Hi, I would like the Pro plan.\n\nMy LinkedIn:\n")}`}
                    data-track="Email for Pro plan"
                    className={buttonClass("primary", "md", "w-full")}
                  >
                    Email us for Pro
                  </a>
                ) : (
                  <StartCta
                    postLoginRedirectURL={plan.id === "free" ? "/dashboard" : "/settings/billing"}
                    variant={plan.id === "pro" ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {plan.id === "free" ? "Start free" : "Start with Pro"}
                  </StartCta>
                )}
                <ul className="flex flex-col gap-3 border-t border-dashed border-line pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-[14px] text-ink">
                      <Check className="mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <section id="teams" className="mt-16 scroll-mt-24 flex flex-col gap-6 rounded-card border border-line bg-sky/30 p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start">
            <div className="flex flex-col gap-3">
              <Eyebrow tone="sky">For teams</Eyebrow>
              <h2 className="text-[28px] leading-[1.15] tracking-[-0.02em]">Posting as a team?</h2>
              <p className="text-[15px] text-body">
                {TEAM_PLAN.name} gives everyone on your team their own drafts from their own work, plus the controls a company needs. {TEAM_PLAN.price}{" "}
                {TEAM_PLAN.period}.
              </p>
              <div className="flex flex-wrap gap-2">
                {MANUAL_BILLING && SITE.contactEmail ? (
                  <a
                    href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("opentopost Team plan")}&body=${encodeURIComponent("Hi, I would like the Team plan.\n\nCompany:\nNumber of members:\n")}`}
                    data-track="Email for Team plan"
                    className={buttonClass("dark", "md")}
                  >
                    Email us for Team
                  </a>
                ) : (
                  <StartCta postLoginRedirectURL="/settings/billing" variant="dark">
                    Start with Team
                  </StartCta>
                )}
                <a
                  href={SITE.contactEmail ? `mailto:${SITE.contactEmail}?subject=opentopost%20Enterprise` : "/self-host"}
                  className={buttonClass("ghost", "md")}
                >
                  {SITE.contactEmail ? "Enterprise: contact us" : "Self-host it"}
                </a>
              </div>
            </div>
            <ul className="flex flex-col gap-2.5">
              {TEAM_PLAN.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-[14px] text-ink">
                  <Check className="mt-0.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <p className="border-t border-line pt-4 text-[13px] text-muted">
            Prefer to run it yourself? The code is public, and{" "}
            <Link href="/self-host" className="underline decoration-dotted underline-offset-4">
              a self-hosted copy
            </Link>{" "}
            has every Team feature with no limits.
          </p>
        </section>
      </Container>
      <section className="pt-24">
        <Container className="flex flex-col gap-10">
          <h2 className="text-[32px] leading-[1.2] tracking-[-0.02em] md:text-title">Pricing questions</h2>
          <Faq items={PRICING_FAQ} />
        </Container>
      </section>
      <FinalCta
        title="Start free today"
        body="Connect GitHub or record a voice note about your week, and see your first draft in a few minutes."
      />
    </MarketingShell>
  );
}
