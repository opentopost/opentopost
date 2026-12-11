"use client";

import { isManager } from "@/lib/roles";
import { useMutation } from "convex/react";
import { ChevronDown, KeyRound, Target } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { api } from "../../../../convex/_generated/api";
import { KeyForm } from "@/components/key-form";
import { IconTile } from "@/components/mark";
import { Button, Card, inputClass, Notice, Spinner } from "@/components/ui";
import { useWorkspace } from "@/components/workspace";
import { errorMessage } from "@/lib/format";
import { SKIP_GOAL_KEY } from "@/lib/onboarding";
import { PROVIDER_INFO, type Provider } from "@/lib/providers";

const OTHERS: Provider[] = ["anthropic", "openai", "openrouter"];

const KNOWN_FOR_EXAMPLES = ["Making payments APIs fast and boring", "Design systems that engineers actually use", "Shipping B2B products with a tiny team"];
const AUDIENCE_EXAMPLES = ["Hiring managers at Series A to C startups", "Founders who need a fractional designer", "Backend engineers who use Postgres"];

function Progress({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5" aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={`h-1 w-8 rounded-full ${index < step ? "bg-accent" : "bg-fill"}`} />
      ))}
    </div>
  );
}

function GoalStep({ onDone }: { onDone: () => void }) {
  const { workspace, member } = useWorkspace();
  const setGoal = useMutation(api.members.setGoal);
  const [knownFor, setKnownFor] = useState(member.goal?.knownFor ?? "");
  const [audience, setAudience] = useState(member.goal?.audience ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await setGoal({ workspaceId: workspace._id, knownFor, audience });
      onDone();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
    }
  }

  function skip() {
    try {
      sessionStorage.setItem(SKIP_GOAL_KEY, "1");
    } catch {
      // Without storage the step shows again next time, which is fine.
    }
    onDone();
  }

  return (
    <>
      <div className="flex flex-col items-center gap-3 text-center">
        <IconTile tone="accent" size={48}>
          <Target size={20} strokeWidth={1.75} />
        </IconTile>
        <h1 className="mt-2 text-[24px] font-medium tracking-[-0.02em]">What should your posts do for you?</h1>
        <p className="max-w-[440px] text-[14px] text-muted">
          Two short answers. opentopost ranks the ideas it finds in your work by how well they build this, so the best one is always first.
        </p>
      </div>
      <Card className="p-5">
        <form onSubmit={submit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="known-for" className="text-[14px] font-medium">
              What do you want to be known for?
            </label>
            <input
              id="known-for"
              value={knownFor}
              onChange={(event) => setKnownFor(event.target.value)}
              placeholder={KNOWN_FOR_EXAMPLES[0]}
              maxLength={200}
              className={inputClass}
              autoFocus
            />
            <div className="flex flex-wrap gap-1.5">
              {KNOWN_FOR_EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setKnownFor(example)}
                  className="rounded-full border border-line px-2.5 py-1 text-[12px] text-body hover:border-ink hover:text-ink"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="audience" className="text-[14px] font-medium">
              Who do you want to reach?
            </label>
            <input
              id="audience"
              value={audience}
              onChange={(event) => setAudience(event.target.value)}
              placeholder={AUDIENCE_EXAMPLES[0]}
              maxLength={200}
              className={inputClass}
            />
            <div className="flex flex-wrap gap-1.5">
              {AUDIENCE_EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setAudience(example)}
                  className="rounded-full border border-line px-2.5 py-1 text-[12px] text-body hover:border-ink hover:text-ink"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
          {error && <Notice tone="error">{error}</Notice>}
          <div className="flex items-center justify-between gap-2">
            <button type="button" onClick={skip} className="text-[13px] text-muted hover:text-ink">
              Skip for now
            </button>
            <Button type="submit" size="md" disabled={pending || knownFor.trim().length < 3 || audience.trim().length < 3}>
              {pending && <Spinner />}
              Save and continue
            </Button>
          </div>
        </form>
      </Card>
    </>
  );
}

function KeyStep({ onDone }: { onDone: () => void }) {
  const { workspace } = useWorkspace();
  const [other, setOther] = useState<Provider>("anthropic");
  return (
    <>
      <div className="flex flex-col items-center gap-3 text-center">
        <IconTile tone="accent" size={48}>
          <KeyRound size={20} strokeWidth={1.75} />
        </IconTile>
        <h1 className="mt-2 text-[24px] font-medium tracking-[-0.02em]">Add a model key</h1>
        <p className="max-w-[440px] text-[14px] text-muted">
          The Free plan runs on your own model key. Gemini has a free tier, so start there. Pro includes the models, so you can skip this.
        </p>
      </div>

      <Card className="p-5">
        <KeyForm workspaceId={workspace._id} provider="google" submitLabel="Save and continue" onSaved={onDone} />
      </Card>

      <details className="group rounded-card border border-line">
        <summary className="flex cursor-pointer items-center justify-between px-5 py-3 text-[14px] font-medium">
          Use another provider
          <ChevronDown size={16} strokeWidth={1.75} className="transition-transform group-open:rotate-180" />
        </summary>
        <div className="flex flex-col gap-4 border-t border-line p-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="other-provider" className="text-[14px] font-medium">
              Provider
            </label>
            <select
              id="other-provider"
              value={other}
              onChange={(event) => setOther(event.target.value as Provider)}
              className={`${inputClass} sm:max-w-[240px]`}
            >
              {OTHERS.map((provider) => (
                <option key={provider} value={provider}>
                  {PROVIDER_INFO[provider].name}
                </option>
              ))}
            </select>
          </div>
          <KeyForm key={other} workspaceId={workspace._id} provider={other} submitLabel="Save and continue" onSaved={onDone} />
        </div>
      </details>
    </>
  );
}

/** A goal first, then a model key when the plan needs one. Owners of a team workspace only see the key. */
export default function Onboarding() {
  const router = useRouter();
  const { workspace, member, solo } = useWorkspace();
  const manager = isManager(member.role);
  const needsKey = manager && !workspace.modelReady;
  const [step, setStep] = useState<"goal" | "key">(solo || !needsKey ? "goal" : "key");
  const total = needsKey ? 2 : 1;
  const done = () => router.push("/dashboard");

  return (
    <div className="mx-auto flex max-w-[560px] flex-col gap-6 pt-4 md:pt-10">
      {total > 1 && <Progress step={step === "goal" ? 1 : 2} total={total} />}
      {step === "goal" ? <GoalStep onDone={() => (needsKey ? setStep("key") : done())} /> : <KeyStep onDone={done} />}
    </div>
  );
}
