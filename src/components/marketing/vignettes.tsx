import {
  ArrowRight,
  Check,
  FileText,
  GitPullRequest,
  Hash,
  ImageIcon,
  Link2,
  Mic,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

/*
 * Illustrations for the homepage: small, crafted pieces of the product caught
 * in the middle of doing something. The How it works page uses real screenshots.
 */

type Tone = "accent" | "sky" | "butter";

const PAPER: Record<Tone, string> = {
  accent: "grid-paper",
  sky: "grid-paper grid-paper-sky",
  butter: "grid-paper grid-paper-butter",
};

function Stage({ tone = "accent", label, children, className = "" }: { tone?: Tone; label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`relative min-w-0 overflow-hidden rounded-card border border-line p-4 sm:p-6 md:p-8 ${PAPER[tone]} ${className}`}>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[12px] border border-line bg-surface text-left shadow-[0_24px_48px_-28px_rgb(16_16_16/0.4)] ${className}`}>{children}</div>
  );
}

const AVATAR = {
  accent: "bg-accent-soft text-accent-deep",
  sky: "bg-sky text-sky-deep",
  butter: "bg-butter-mid text-[#6b5200]",
  lime: "bg-lime text-lime-ink",
  ink: "bg-ink text-white",
};

function Avatar({ initials, tone = "accent", size = 24 }: { initials: string; tone?: keyof typeof AVATAR; size?: number }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-medium ${AVATAR[tone]}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
    >
      {initials}
    </span>
  );
}

function Step({ children, live = false }: { children: ReactNode; live?: boolean }) {
  return (
    <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-wide text-ink/60 uppercase">
      <span className={`size-1.5 rounded-full ${live ? "otp-pulse bg-accent" : "bg-ink/30"}`} />
      {children}
    </p>
  );
}

function Tag({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "plain" | "sky" | "lime" | "danger" }) {
  const tones = {
    accent: "bg-accent-soft text-accent-deep",
    plain: "bg-fill text-ink",
    sky: "bg-sky text-sky-deep",
    lime: "bg-lime text-lime-ink",
    danger: "bg-danger-soft text-danger",
  };
  return <span className={`inline-flex items-center gap-1 rounded-[4px] px-1.5 py-0.5 text-[11px] font-medium ${tones[tone]}`}>{children}</span>;
}

function Quote({ children, source }: { children: ReactNode; source: string }) {
  return (
    <div className="rounded-[8px] border border-line bg-canvas/50 px-3 py-2.5">
      <p className="border-l-2 border-accent-mid pl-2.5 text-[12px] leading-relaxed text-body">{children}</p>
      <p className="mt-1.5 text-[11px] text-muted">{source}</p>
    </div>
  );
}

function Working({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 border-t border-line px-4 py-2.5">
      <Sparkles size={12} strokeWidth={1.75} className="shrink-0 text-accent-deep" />
      <span className="text-[11px] text-muted">{label}</span>
      <span className="relative ml-auto h-1 w-20 overflow-hidden rounded-full bg-fill">
        <span className="otp-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-accent" />
      </span>
    </div>
  );
}

const Caret = () => <span className="otp-caret ml-px inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-accent" />;

/* ------------------------------------------------------------------------ */

/** Hero: one person's merged PR becomes a moment with its proof, then a post in their voice with the claim check visible. */
export function HeroVignette() {
  return (
    <Stage label="A merged pull request becomes a moment with its quote, then a LinkedIn draft in your voice, with two claims checked and one unsupported claim flagged">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center">
        <div className="flex flex-col gap-3 lg:-translate-y-6">
          <Step>Read from GitHub</Step>
          <Panel>
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <GitPullRequest size={14} strokeWidth={1.75} className="shrink-0 text-[#8250df]" />
              <p className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink">#1287 Lazy-load crypto, parse config at build time</p>
              <Tag tone="plain">Merged</Tag>
            </div>
            <div className="flex flex-col gap-2 px-4 py-3 text-[12px] leading-relaxed text-body">
              <p>Cold starts were slow because we loaded crypto and parsed config on every boot.</p>
              <p>
                Measured over 2,000 invocations in staging:{" "}
                <mark className="rounded-[3px] bg-accent-soft px-0.5 text-ink">p50 cold start went from 1.4s to 380ms</mark>.
              </p>
            </div>
          </Panel>
          <Panel className="flex items-center gap-2.5 px-4 py-2.5">
            <Mic size={14} strokeWidth={1.75} className="shrink-0 text-accent-deep" />
            <p className="min-w-0 truncate text-[12px] text-body">
              <span className="font-medium text-ink">Voice note</span> · 1:48 about why it mattered
            </p>
          </Panel>
        </div>

        <div className="flex flex-col gap-3 lg:translate-y-6">
          <Step>Moment found</Step>
          <Panel className="flex flex-col gap-3 p-4">
            <div className="flex items-center gap-1.5">
              <Tag>measured</Tag>
              <span className="ml-auto text-[11px] text-muted">Fits your goal · 88</span>
            </div>
            <p className="text-[14px] leading-snug font-medium text-ink">Cold starts went from 1.4 seconds to 380 ms</p>
            <Quote source="PR #1287 · you">“p50 cold start went from 1.4s to 380ms”</Quote>
            <Quote source="PR #1287 · you">“Measured over 2,000 invocations in staging”</Quote>
          </Panel>
        </div>

        <div className="flex flex-col gap-3">
          <Step live>Drafting in your voice</Step>
          <Panel>
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-2.5">
              <Avatar initials="You" tone="lime" size={28} />
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-medium text-ink">Your post</p>
                <p className="text-[11px] text-muted">LinkedIn · Draft</p>
              </div>
              <Tag tone="danger">1 flag</Tag>
            </div>
            <div className="flex flex-col gap-2.5 px-4 py-3 text-[13px] leading-relaxed text-ink">
              <p>Our edge worker spent most of its cold start not running our code.</p>
              <p>
                Two changes took it{" "}
                <span className="rounded-[3px] bg-lime/70 px-0.5">from 1.4 seconds to 380 ms</span>, measured over{" "}
                <span className="rounded-[3px] bg-lime/70 px-0.5">2,000 invocations</span>.
              </p>
              <p>
                <span className="underline decoration-danger decoration-wavy decoration-1 underline-offset-4">Users noticed the next day</span>
                <Caret />
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 px-4 pb-3">
              <Tag tone="lime">
                <Check size={10} strokeWidth={2.5} /> 1.4s to 380 ms
              </Tag>
              <Tag tone="lime">
                <Check size={10} strokeWidth={2.5} /> 2,000 invocations
              </Tag>
              <Tag tone="danger">
                <X size={10} strokeWidth={2.5} /> No source says users noticed
              </Tag>
            </div>
            <Working label="Checking claims against the PR" />
          </Panel>
        </div>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

const SOURCES = [
  { icon: <GitPullRequest size={12} strokeWidth={1.75} />, name: "PR #1301", text: "Generate the idempotency key before the call" },
  { icon: <Check size={12} strokeWidth={2} />, name: "PAY-418", text: "Refund duplicate charges · Done" },
  { icon: <FileText size={12} strokeWidth={1.75} />, name: "Notion", text: "Postmortem: duplicate charges, 3 Dec" },
  { icon: <Mic size={12} strokeWidth={1.75} />, name: "Voice note", text: "What I check first in retry code now" },
];

function MomentsVignette() {
  return (
    <Stage label="A pull request, a Linear issue, a postmortem and a voice note become one moment, with its quote kept and an unsupported claim removed">
      <div className="flex flex-col gap-4">
        <Panel className="divide-y divide-line">
          {SOURCES.map((source) => (
            <div key={source.name} className="flex items-center gap-2.5 px-3.5 py-2">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-fill text-ink">{source.icon}</span>
              <span className="w-[72px] shrink-0 font-mono text-[11px] text-muted">{source.name}</span>
              <span className="min-w-0 flex-1 truncate text-[12px] text-body">{source.text}</span>
              <Check size={12} strokeWidth={2.5} className="shrink-0 text-lime-ink" />
            </div>
          ))}
        </Panel>
        <div className="flex justify-center text-ink/40">
          <ArrowRight size={16} strokeWidth={1.75} className="rotate-90" />
        </div>
        <Panel className="flex flex-col gap-3 p-4 md:ml-10">
          <div className="flex items-center gap-1.5">
            <Tag>lesson</Tag>
            <span className="ml-auto text-[11px] text-muted">4 sources</span>
          </div>
          <p className="text-[15px] font-medium text-ink">Duplicate charges came from creating the idempotency key too late</p>
          <Quote source="Notion · Postmortem">“the idempotency key was generated after the network call, so the retry got a new key”</Quote>
          <div className="flex items-start gap-2 rounded-[8px] bg-danger-soft px-3 py-2 text-[12px] text-danger">
            <X size={13} strokeWidth={2} className="mt-0.5 shrink-0" />
            <span>
              Removed <span className="line-through">“zero payment bugs since”</span>. No source says this.
            </span>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

function DraftVignette() {
  return (
    <Stage tone="sky" label="A draft with one claim linked to its source quote and one unsupported claim flagged for removal">
      <Panel className="relative">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-2.5">
          <Avatar initials="You" tone="sky" size={28} />
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-medium text-ink">Your post</p>
            <p className="text-[11px] text-muted">Draft · 1 claim needs a source</p>
          </div>
          <Tag tone="danger">1 flag</Tag>
        </div>
        <div className="flex flex-col gap-3 px-4 py-4 text-[13px] leading-relaxed text-ink">
          <p>We renamed one setting. That was the whole change.</p>
          <p>
            “Endpoint subscription management” became “Choose which events you get”, and{" "}
            <span className="rounded-[3px] bg-lime/70 px-0.5 ring-1 ring-lime-ink/30">searches that end in no click dropped from 31% to 12%</span>.
          </p>
          <div className="rounded-[10px] border border-line bg-surface p-3 shadow-[0_16px_32px_-16px_rgb(16_16_16/0.35)] md:mx-6">
            <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-lime-ink">
              <Check size={11} strokeWidth={2.5} /> Supported by
            </p>
            <Quote source="Google Doc: Search rename results · you">“Searches that end in no click dropped from 31% to 12% in the week after the rename”</Quote>
          </div>
          <p>
            Clear labels{" "}
            <span className="underline decoration-danger decoration-wavy decoration-1 underline-offset-4">triple your documentation engagement</span>.
          </p>
          <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-danger/25 bg-danger-soft px-3 py-2.5 md:mx-6">
            <X size={13} strokeWidth={2} className="shrink-0 text-danger" />
            <span className="min-w-0 flex-1 text-[12px] text-danger">No source says “triple”.</span>
            <span className="rounded-[6px] bg-surface px-2 py-1 text-[11px] font-medium text-ink ring-1 ring-line">Remove</span>
            <span className="rounded-[6px] bg-ink px-2 py-1 text-[11px] font-medium text-white">Rewrite</span>
          </div>
        </div>
      </Panel>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

const WAVE = [6, 14, 9, 20, 12, 24, 16, 8, 18, 11, 22, 7, 15, 10, 19, 13, 6, 17, 9, 12];

function VoiceVignette() {
  return (
    <Stage tone="butter" label="A voice note, a screenshot of a post, and a blog link update your voice profile">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
        <div className="flex flex-col gap-2.5">
          <Panel className="flex items-center gap-3 px-3.5 py-3">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
              <Mic size={13} strokeWidth={2} />
            </span>
            <span className="otp-wave flex h-6 flex-1 items-center gap-[3px]">
              {WAVE.map((h, i) => (
                <span key={i} className="w-[3px] rounded-full bg-ink/70" style={{ height: h, animationDelay: `${(i % 7) * 0.12}s` }} />
              ))}
            </span>
            <span className="font-mono text-[11px] text-muted">0:42</span>
          </Panel>
          <Panel className="flex gap-3 px-3.5 py-3">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] bg-fill text-ink">
              <ImageIcon size={13} strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] text-muted">Tweet screenshot · text found</p>
              <p className="mt-0.5 text-[12px] leading-snug text-ink">“The fix was two lines. Finding them took two days.”</p>
            </div>
          </Panel>
          <Panel className="flex items-center gap-3 px-3.5 py-3">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] bg-fill text-ink">
              <Link2 size={13} strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium text-ink">Notes on retries I wish I had read earlier</p>
              <p className="truncate text-[11px] text-muted">Your blog · Article</p>
            </div>
          </Panel>
        </div>
        <Panel>
          <div className="flex items-center gap-2.5 border-b border-line px-4 py-2.5">
            <Avatar initials="You" tone="lime" size={28} />
            <p className="flex-1 text-[12px] font-medium text-ink">Your voice</p>
            <span className="font-mono text-[11px] text-muted">v4 · just now</span>
          </div>
          <ul className="flex flex-col gap-2 px-4 py-3 text-[12px] leading-snug text-body">
            <li className="flex gap-2">
              <span className="text-faint">·</span> Opens with the result, then the story
            </li>
            <li className="flex gap-2">
              <span className="text-faint">·</span> Short sentences. Often fragments.
            </li>
            <li className="-mx-2 flex gap-2 rounded-[6px] bg-accent-soft px-2 py-1.5 text-ink">
              <span className="text-accent-deep">+</span> Says how long the hunt took, not only the fix
              <span className="ml-auto shrink-0 text-[10px] font-medium text-accent-deep">from voice note</span>
            </li>
            <li className="flex gap-2">
              <span className="text-faint">·</span> Ends on one rule, never a question
            </li>
          </ul>
          <div className="flex flex-wrap items-center gap-1.5 border-t border-line px-4 py-2.5">
            <span className="text-[11px] text-muted">Never says</span>
            <Tag tone="danger">excited to announce</Tag>
            <Tag tone="danger">game-changer</Tag>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

const WEEK: { day: string; posts: { title: string; state: "posted" | "scheduled" | "live" }[] }[] = [
  { day: "Mon 7", posts: [{ title: "Every cron job is a question", state: "posted" }] },
  { day: "Tue 8", posts: [] },
  { day: "Wed 9", posts: [{ title: "1.4s to 380 ms", state: "live" }] },
  { day: "Thu 10", posts: [] },
  { day: "Fri 11", posts: [{ title: "Two lines, 19 refunds", state: "scheduled" }] },
];

function CalendarVignette() {
  return (
    <Stage label="Your week of posts, with one publishing to LinkedIn right now">
      <div className="flex flex-col gap-4">
        <Panel className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <p className="text-[12px] font-medium text-ink">Your week</p>
            <span className="text-[11px] text-muted">3 posts planned</span>
          </div>
          <div className="grid grid-cols-5 divide-x divide-line [&>*]:min-w-0">
            {WEEK.map((col) => (
              <div key={col.day} className="flex min-h-[132px] flex-col gap-1.5 p-1.5 sm:p-2">
                <p className="px-0.5 text-[10px] font-medium text-muted sm:text-[11px]">{col.day}</p>
                {col.posts.map((post) => (
                  <div
                    key={post.title}
                    className={`flex flex-col gap-1 rounded-[6px] px-1.5 py-1.5 text-[10px] leading-tight sm:text-[11px] ${
                      post.state === "live" ? "bg-accent-soft ring-1 ring-accent" : post.state === "posted" ? "bg-fill" : "border border-dashed border-ink/25"
                    }`}
                  >
                    {post.state === "posted" && <Check size={10} strokeWidth={2.5} className="text-lime-ink" />}
                    <span className="line-clamp-2 text-ink">{post.title}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Panel>
        <Panel className="md:ml-auto md:w-[78%]">
          <div className="flex items-center gap-2.5 px-4 py-3">
            <Avatar initials="You" tone="lime" size={28} />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium text-ink">Publishing to LinkedIn</p>
              <p className="truncate text-[11px] text-muted">Our edge worker spent most of its cold start not running our code…</p>
            </div>
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0a66c2] text-white">
              <Send size={12} strokeWidth={2} />
            </span>
          </div>
          <div className="flex items-center gap-3 border-t border-line px-4 py-2.5">
            <span className="text-[11px] text-muted">Wed 9:00 AM</span>
            <span className="relative ml-auto h-1 w-28 overflow-hidden rounded-full bg-fill">
              <span className="otp-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-[#0a66c2]" />
            </span>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

const CLICKS = [42, 118, 96, 210, 164, 88, 61];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

function RecapVignette() {
  const max = Math.max(...CLICKS);
  return (
    <Stage tone="sky" label="A weekly recap with posts, link clicks, signups, demos, a chart of clicks by day, and the top post">
      <Panel>
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <p className="text-[12px] font-medium text-ink">Recap · Week of 12 Oct</p>
          <Tag tone="plain">
            <Hash size={10} strokeWidth={2} /> sent to general
          </Tag>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {[
            { label: "Posts", value: "11", delta: "+3" },
            { label: "Link clicks", value: "779", delta: "+41%" },
            { label: "Signups", value: "37", delta: "+12" },
            { label: "Demos booked", value: "4", delta: "+2" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface px-4 py-3">
              <p className="text-[11px] text-muted">{stat.label}</p>
              <p className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-[22px] tracking-[-0.02em] text-ink">{stat.value}</span>
                <span className="text-[11px] font-medium text-lime-ink">{stat.delta}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-line px-4 pt-4 pb-3">
          <p className="mb-3 text-[11px] text-muted">Clicks by day</p>
          <div className="flex h-24 items-end gap-2">
            {CLICKS.map((value, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <span className={`w-full rounded-t-[4px] ${i === 3 ? "bg-accent" : "bg-sky-mid"}`} style={{ height: `${(value / max) * 80}px` }} />
                <span className="text-[10px] text-muted">{DAYS[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2.5 border-t border-line px-4 py-3">
          <Avatar initials="TA" tone="butter" size={24} />
          <p className="min-w-0 flex-1 truncate text-[12px] text-ink">Event replay: debug a webhook without waiting for the next one</p>
          <span className="shrink-0 text-[11px] text-muted">
            <span className="font-medium text-ink">210</span> clicks · <span className="font-medium text-ink">14</span> signups
          </span>
        </div>
      </Panel>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

const RESULTS = [
  { title: "Two lines, 19 refunds", clicks: 141, outcomes: ["DM", "Call", "Invite to speak"] },
  { title: "Our retries gave up too early", clicks: 64, outcomes: [] },
  { title: "1.4s to 380 ms", clicks: 47, outcomes: ["DM"] },
];

function ResultsVignette() {
  return (
    <Stage tone="sky" label="Your results: clicks on each post from its tracked link, and the DMs, calls and invites you logged against each post">
      <Panel>
        <div className="grid grid-cols-3 gap-px border-b border-line bg-line">
          {[
            { label: "Posts", value: "4" },
            { label: "Link clicks", value: "270" },
            { label: "Things it brought", value: "4" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface px-4 py-3">
              <p className="text-[11px] text-muted">{stat.label}</p>
              <p className="mt-0.5 text-[22px] tracking-[-0.02em] text-ink">{stat.value}</p>
            </div>
          ))}
        </div>
        <ul>
          {RESULTS.map((row) => (
            <li key={row.title} className="flex items-center gap-3 border-t border-line px-4 py-3 first:border-t-0">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-ink">{row.title}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {row.outcomes.length ? row.outcomes.map((label) => <Tag key={label}>{label}</Tag>) : <span className="text-[11px] text-muted">Nothing logged yet</span>}
                </div>
              </div>
              <span className="shrink-0 text-[12px] text-muted">
                <span className="font-medium text-ink">{row.clicks}</span> clicks
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-start gap-2.5 border-t border-line bg-accent-soft/40 px-4 py-3">
          <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">DM</span>
          <p className="min-w-0 text-[12px] leading-relaxed text-ink">
            “An engineering manager at a payments startup asked how we test retry logic”
            <span className="mt-0.5 block text-[11px] text-muted">Logged 2 days after “Two lines, 19 refunds”</span>
          </p>
        </div>
      </Panel>
    </Stage>
  );
}

/* ------------------------------------------------------------------------ */

const TOUR_VIGNETTES = {
  moments: MomentsVignette,
  draft: DraftVignette,
  voice: VoiceVignette,
  calendar: CalendarVignette,
  recap: RecapVignette,
  results: ResultsVignette,
} as const;

export type VignetteName = keyof typeof TOUR_VIGNETTES;

export function Vignette({ name }: { name: VignetteName }) {
  const Component = TOUR_VIGNETTES[name];
  return <Component />;
}
