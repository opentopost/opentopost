"use client";

import { useMutation, useQuery } from "convex/react";
import { ExternalLink, MousePointerClick, Plus, Trash2, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import { OUTCOME_KINDS, OUTCOME_LABELS, type OutcomeKind } from "../../../../convex/lib/results";
import { SkeletonList } from "@/components/loader";
import { Badge, Button, buttonClass, Card, EmptyState, inputClass, Notice, PageHeader, Spinner } from "@/components/ui";
import { useWorkspace } from "@/components/workspace";
import { errorMessage, timeAgo } from "@/lib/format";

const PLACEHOLDERS: Record<OutcomeKind, string> = {
  dm: "A staff engineer at a fintech asked how we handled retries",
  call: "Intro call with a founder who read the migration post",
  offer: "Offer for a senior backend role",
  client: "Signed a three-month design retainer",
  speaking: "Asked to give the talk at a local meetup",
  other: "What happened",
};

const dateLabel = (time: number) => new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short" });

function LogForm({
  workspaceId,
  posts,
  postId,
  onDone,
}: {
  workspaceId: Id<"workspaces">;
  posts: { postId: Id<"posts">; title: string; postedAt: number }[];
  postId: Id<"posts"> | "";
  onDone: () => void;
}) {
  const add = useMutation(api.outcomes.add);
  const [kind, setKind] = useState<OutcomeKind>("dm");
  const [note, setNote] = useState("");
  const [post, setPost] = useState<Id<"posts"> | "">(postId);
  const [day, setDay] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await add({ workspaceId, kind, note, postId: post || undefined, at: day ? new Date(`${day}T12:00:00`).getTime() : undefined });
      onDone();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 rounded-item border border-line bg-surface p-4">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[13px] font-medium">What happened?</legend>
        <div className="flex flex-wrap gap-1.5">
          {OUTCOME_KINDS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={kind === value}
              onClick={() => setKind(value)}
              className={`rounded-full border px-3 py-1 text-[13px] ${kind === value ? "border-ink bg-ink text-white" : "border-line text-body hover:border-ink"}`}
            >
              {OUTCOME_LABELS[value]}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-1.5 text-[13px] font-medium">
        In a few words
        <input value={note} onChange={(event) => setNote(event.target.value)} placeholder={PLACEHOLDERS[kind]} maxLength={280} className={inputClass} autoFocus />
      </label>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_180px]">
        <label className="flex flex-col gap-1.5 text-[13px] font-medium">
          Which post started it?
          <select value={post} onChange={(event) => setPost(event.target.value as Id<"posts"> | "")} className={inputClass}>
            <option value="">Not sure, or no post</option>
            {posts.map((row) => (
              <option key={row.postId} value={row.postId}>
                {dateLabel(row.postedAt)} · {row.title}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-medium">
          When
          <input type="date" value={day} max={new Date().toISOString().slice(0, 10)} onChange={(event) => setDay(event.target.value)} className={inputClass} />
        </label>
      </div>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending || note.trim().length < 3}>
          {pending && <Spinner />}
          Save
        </Button>
      </div>
    </form>
  );
}

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="flex flex-col gap-1 bg-surface px-5 py-4">
      <p className="text-[12px] text-muted">{label}</p>
      <p className="text-[28px] leading-none tracking-[-0.02em] text-ink tabular-nums">{value.toLocaleString("en-US")}</p>
      {hint && <p className="text-[12px] text-muted">{hint}</p>}
    </div>
  );
}

export default function Results() {
  const { workspace, features } = useWorkspace();
  const data = useQuery(api.outcomes.mine, { workspaceId: workspace._id });
  const remove = useMutation(api.outcomes.remove);
  const [logging, setLogging] = useState<Id<"posts"> | "" | null>(null);

  const kinds = data ? OUTCOME_KINDS.filter((kind) => data.totals.byKind[kind] > 0) : [];
  const outcomesFor = (postId: Id<"posts">) => data?.outcomes.filter((row) => row.postId === postId) ?? [];

  return (
    <div className="mx-auto flex max-w-[880px] flex-col gap-6">
      <PageHeader
        title="Results"
        description="What your posts brought you in the last 90 days. Clicks come from the tracked link on each post. DMs, calls, offers and clients you log yourself, because LinkedIn does not share them."
        action={
          logging === null && (
            <Button size="md" onClick={() => setLogging("")}>
              <Plus size={14} strokeWidth={1.75} /> Log what it brought
            </Button>
          )
        }
      />

      {logging !== null && data && (
        <LogForm workspaceId={workspace._id} posts={data.posts} postId={logging} onDone={() => setLogging(null)} />
      )}

      {data === undefined ? (
        <SkeletonList label="Loading results" />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
            <Stat label="Posts" value={data.totals.posts} />
            <Stat label="Link clicks" value={data.totals.clicks} />
            {features.conversions ? <Stat label="Signups" value={data.totals.signups} /> : <Stat label="DMs and calls" value={data.totals.byKind.dm + data.totals.byKind.call} />}
            <Stat label="Things it brought" value={data.totals.outcomes} hint={kinds.length ? kinds.map((kind) => `${data.totals.byKind[kind]} ${OUTCOME_LABELS[kind].toLowerCase()}`).join(", ") : undefined} />
          </div>

          <section className="flex flex-col gap-3">
            <h2 className="text-[16px] font-medium">Posts</h2>
            {data.posts.length === 0 ? (
              <EmptyState
                icon={<TrendingUp size={20} strokeWidth={1.75} />}
                title="Nothing posted yet"
                body="Approve a draft and schedule it. Each post gets a tracked link, and its clicks show up here."
              >
                <Link href="/drafts" className={buttonClass("primary", "md")}>
                  Open drafts
                </Link>
              </EmptyState>
            ) : (
              <Card className="overflow-hidden">
                <ul>
                  {data.posts.map((post) => {
                    const logged = outcomesFor(post.postId);
                    return (
                      <li key={post.postId} className="flex flex-col gap-2 border-t border-line px-5 py-4 first:border-t-0 sm:flex-row sm:items-center sm:gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-medium text-ink">{post.title}</p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
                            <span>{dateLabel(post.postedAt)}</span>
                            <a href={post.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
                              On LinkedIn <ExternalLink size={11} strokeWidth={1.75} />
                            </a>
                            {logged.map((row) => (
                              <Badge key={row._id} tone="accent">
                                {OUTCOME_LABELS[row.kind]}
                              </Badge>
                            ))}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-4">
                          <span className="inline-flex items-center gap-1.5 text-[13px] text-ink tabular-nums" title={post.tracked ? "Clicks on the tracked link" : "This post has no tracked link"}>
                            <MousePointerClick size={13} strokeWidth={1.75} className="text-muted" />
                            {post.tracked ? post.clicks : "No link"}
                          </span>
                          {features.conversions && post.signups > 0 && <span className="text-[13px] text-ink tabular-nums">{post.signups} signups</span>}
                          <Button variant="secondary" onClick={() => setLogging(post.postId)}>
                            Log
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[16px] font-medium">What it brought</h2>
            {data.outcomes.length === 0 ? (
              <p className="rounded-card border border-dashed border-line px-5 py-6 text-[14px] text-muted">
                When a post leads to a DM, a call, an offer or a client, log it here and tie it to the post. After a few weeks you will see which kind of post
                actually moves your goal.
              </p>
            ) : (
              <Card className="overflow-hidden">
                <ul>
                  {data.outcomes.map((row) => (
                    <li key={row._id} className="flex items-start gap-3 border-t border-line px-5 py-3.5 first:border-t-0">
                      <Badge tone="accent">{OUTCOME_LABELS[row.kind]}</Badge>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] text-ink">{row.note}</p>
                        <p className="mt-0.5 text-[12px] text-muted">
                          {timeAgo(row.at)}
                          {row.postTitle ? ` · from "${row.postTitle}"` : ""}
                        </p>
                      </div>
                      <Button variant="ghost" aria-label="Remove" className="w-8 px-0" onClick={() => void remove({ outcomeId: row._id })}>
                        <Trash2 size={14} strokeWidth={1.75} />
                      </Button>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </section>
        </>
      )}
    </div>
  );
}
