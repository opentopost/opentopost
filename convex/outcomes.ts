import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireMember } from "./lib/auth";
import { OUTCOME_KINDS, personalResults } from "./lib/results";

/*
 * What a post brought you, in your own words: a DM from a hiring manager, a call, an offer, a client.
 * LinkedIn does not tell us any of this, so you log it, and tie it to the post that started it.
 */

const outcomeKind = v.union(...OUTCOME_KINDS.map((kind) => v.literal(kind)));

/** Your posts in the last 90 days with their clicks, and everything you logged. */
export const mine = query({
  args: { workspaceId: v.id("workspaces"), days: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const me = await requireMember(ctx, args.workspaceId);
    const days = Math.min(365, Math.max(7, Math.round(args.days ?? 90)));
    return personalResults(ctx, me, days);
  },
});

export const add = mutation({
  args: {
    workspaceId: v.id("workspaces"),
    kind: outcomeKind,
    note: v.string(),
    postId: v.optional(v.id("posts")),
    at: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const me = await requireMember(ctx, args.workspaceId);
    const note = args.note.trim().replace(/\s+/g, " ");
    if (note.length < 3) throw new ConvexError("Say in a few words what happened.");
    if (note.length > 280) throw new ConvexError("Keep it under 280 characters.");
    if (args.postId) {
      const post = await ctx.db.get(args.postId);
      if (!post || post.memberId !== me._id) throw new ConvexError("Choose one of your own posts.");
    }
    const now = Date.now();
    const at = args.at && args.at <= now && args.at > now - 365 * 24 * 60 * 60 * 1000 ? args.at : now;
    return ctx.db.insert("outcomes", {
      workspaceId: args.workspaceId,
      memberId: me._id,
      postId: args.postId,
      kind: args.kind,
      note,
      at,
      createdAt: now,
    });
  },
});

export const remove = mutation({
  args: { outcomeId: v.id("outcomes") },
  handler: async (ctx, args) => {
    const row = await ctx.db.get(args.outcomeId);
    if (!row) return;
    const me = await requireMember(ctx, row.workspaceId);
    if (row.memberId !== me._id) throw new ConvexError("You can only remove your own entries.");
    await ctx.db.delete(row._id);
  },
});
