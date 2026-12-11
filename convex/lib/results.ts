import type { Doc, Id } from "../_generated/dataModel";
import type { QueryCtx } from "../_generated/server";

const DAY = 24 * 60 * 60 * 1000;

export const OUTCOME_KINDS = ["dm", "call", "offer", "client", "speaking", "other"] as const;
export type OutcomeKind = (typeof OUTCOME_KINDS)[number];

export const OUTCOME_LABELS: Record<OutcomeKind, string> = {
  dm: "DM",
  call: "Call",
  offer: "Job offer",
  client: "Client",
  speaking: "Invite to speak",
  other: "Other",
};

/** One person's posts with the clicks each one brought, and the outcomes they logged, newest first. */
export async function personalResults(ctx: QueryCtx, member: Doc<"members">, days = 90, now = Date.now()) {
  const since = now - days * DAY;
  const posts = (
    await ctx.db
      .query("posts")
      .withIndex("by_member", (q) => q.eq("memberId", member._id))
      .collect()
  )
    .filter((post) => post.postedAt >= since)
    .sort((a, b) => b.postedAt - a.postedAt);
  const outcomes = (
    await ctx.db
      .query("outcomes")
      .withIndex("by_member_at", (q) => q.eq("memberId", member._id).gte("at", since))
      .collect()
  ).sort((a, b) => b.at - a.at);

  const rows = [];
  for (const post of posts) {
    const draft = post.draftId ? await ctx.db.get(post.draftId) : null;
    const links: Doc<"trackedLinks">[] = post.draftId
      ? await ctx.db
          .query("trackedLinks")
          .withIndex("by_draft", (q) => q.eq("draftId", post.draftId!))
          .collect()
      : [];
    if (post.trackedLinkId && !links.some((link) => link._id === post.trackedLinkId)) {
      const link = await ctx.db.get(post.trackedLinkId);
      if (link) links.push(link);
    }
    let signups = 0;
    for (const link of links) {
      signups += (
        await ctx.db
          .query("conversions")
          .withIndex("by_link", (q) => q.eq("trackedLinkId", link._id))
          .collect()
      ).length;
    }
    rows.push({
      postId: post._id,
      title: draft?.title ?? "LinkedIn post",
      url: post.linkedinUrl,
      postedAt: post.postedAt,
      tracked: links.length > 0,
      clicks: links.reduce((sum, link) => sum + (link.clicks ?? 0), 0),
      signups,
      outcomes: outcomes.filter((row) => row.postId === post._id).map((row) => row._id as Id<"outcomes">),
    });
  }

  const titles = new Map(rows.map((row) => [row.postId as string, row.title]));
  const byKind = Object.fromEntries(OUTCOME_KINDS.map((kind) => [kind, outcomes.filter((row) => row.kind === kind).length])) as Record<OutcomeKind, number>;
  return {
    days,
    posts: rows,
    outcomes: outcomes.map((row) => ({
      _id: row._id,
      kind: row.kind as OutcomeKind,
      note: row.note,
      at: row.at,
      postId: row.postId ?? null,
      postTitle: row.postId ? (titles.get(row.postId) ?? "An older post") : null,
    })),
    totals: {
      posts: rows.length,
      clicks: rows.reduce((sum, row) => sum + row.clicks, 0),
      signups: rows.reduce((sum, row) => sum + row.signups, 0),
      outcomes: outcomes.length,
      byKind,
    },
  };
}
