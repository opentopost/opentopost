import { HOSTED } from "../../convex/lib/limits";
import { AI_CALLS, PLAN_LIMITS, TEAM_INCLUDED_SEATS } from "../../convex/lib/planLimits";

export type PlanId = "free" | "pro" | "team" | "enterprise";

export type PlanInfo = {
  id: PlanId;
  name: string;
  who: string;
  price: string;
  period: string;
  yearly?: string;
  tone: string;
  features: string[];
};

/** The plans for one person. Team and Enterprise are below them, in the short section for teams. */
export const PLANS: PlanInfo[] = [
  {
    id: "free",
    name: "Free",
    who: "Bring your own model key",
    price: "$0",
    period: "forever",
    tone: "bg-fill",
    features: [
      "Bring your own key: Gemini, Claude, OpenAI, or OpenRouter",
      `${HOSTED.sources} sources, from GitHub, Linear, Notion, Google Docs, or notes`,
      "A scan of your work every week",
      "Posts in your voice, with every claim checked against its source",
      "Scheduled posting to LinkedIn with a tracked link",
      "Results: clicks per post and what each post brought you",
      "A recap email every Friday",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    who: "We run the models for you",
    price: "$19",
    period: "a month",
    yearly: "$15 a month billed yearly",
    tone: "bg-accent-soft",
    features: [
      "Claude models included. No API key needed",
      `${AI_CALLS.pro.toLocaleString("en-US")} AI runs a month`,
      "A scan of your work every day",
      `${PLAN_LIMITS.pro.manualScansPerDay} extra scans a day when you ship something`,
      `${PLAN_LIMITS.pro.sources} sources and ${PLAN_LIMITS.pro.mcpServers} MCP servers`,
      "Everything in Free",
    ],
  },
  {
    id: "team",
    name: "Team",
    who: "For a team that posts together",
    price: "$15",
    period: `per member a month, ${TEAM_INCLUDED_SEATS} members minimum`,
    tone: "bg-sky",
    features: [
      "Everything in Pro, for every member",
      `${AI_CALLS.teamPerSeat} AI runs per member a month`,
      "Review before posting, with approvers",
      "Company rules and the company page",
      "Slack: ideas from your channels and a team recap",
      "Signup tracking from your own site or CRM",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    who: "For larger companies",
    price: "Custom",
    period: "",
    tone: "bg-butter",
    features: ["Everything in Team", "SSO with SAML and SCIM", "Audit logs", "Help running opentopost on your own infrastructure"],
  },
];

export const PERSONAL_PLANS = PLANS.filter((plan) => plan.id === "free" || plan.id === "pro");
export const TEAM_PLAN = PLANS.find((plan) => plan.id === "team")!;
