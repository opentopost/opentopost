import { ConvexError, v } from "convex/values";
import { z } from "zod";
import { internal } from "./_generated/api";
import { internalAction, internalMutation, internalQuery, mutation, query } from "./_generated/server";
import { currentProvider, describeError, structured } from "./lib/ai";
import { requireMember } from "./lib/auth";
import { notesSource } from "./sources";

/*
 * A voice note about your week. You talk for a couple of minutes, opentopost writes down your
 * exact words, and the transcript is saved as a note that the next scan reads like any other source.
 * The audio is deleted as soon as it is transcribed.
 */

const MAX_BYTES = 15 * 1024 * 1024;
const MIN_TEXT = 60;

const TRANSCRIBE = `Transcribe the speech in this recording exactly as the speaker says it.
Keep their own words, names, and numbers. Leave out only "um" and "uh". Do not summarize or add words.
Use paragraphs where the speaker pauses. If there is no clear speech, return empty text.
Also give a plain title of six words or fewer that says what the speaker worked on.`;

export const uploadUrl = mutation({
  args: { workspaceId: v.id("workspaces") },
  handler: async (ctx, args) => {
    await requireMember(ctx, args.workspaceId);
    return ctx.storage.generateUploadUrl();
  },
});

export const add = mutation({
  args: { workspaceId: v.id("workspaces"), storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    const member = await requireMember(ctx, args.workspaceId);
    const file = await ctx.db.system.get(args.storageId);
    const fail = async (message: string) => {
      await ctx.storage.delete(args.storageId);
      throw new ConvexError(message);
    };
    if (!file) throw new ConvexError("The recording did not finish uploading. Try again.");
    const family = (file.contentType ?? "").split("/")[0];
    if (family !== "audio" && family !== "video") await fail("That is not a recording. Record again.");
    if (file.size > MAX_BYTES) await fail("Keep voice notes under five minutes.");
    try {
      await notesSource(ctx, args.workspaceId);
    } catch (error) {
      await ctx.storage.delete(args.storageId);
      throw error;
    }
    const noteId = await ctx.db.insert("voiceNotes", {
      workspaceId: args.workspaceId,
      memberId: member._id,
      storageId: args.storageId,
      mimeType: (file.contentType ?? "audio/webm").split(";")[0],
      status: "processing",
      createdAt: Date.now(),
    });
    await ctx.scheduler.runAfter(0, internal.voiceNotes.transcribe, { noteId });
  },
});

/** Voice notes still being transcribed, or that failed, for the person who recorded them. */
export const pending = query({
  args: { workspaceId: v.id("workspaces") },
  handler: async (ctx, args) => {
    const member = await requireMember(ctx, args.workspaceId);
    const rows = await ctx.db
      .query("voiceNotes")
      .withIndex("by_member", (q) => q.eq("memberId", member._id))
      .collect();
    return rows.map((row) => ({ _id: row._id, status: row.status, error: row.error ?? null, createdAt: row.createdAt }));
  },
});

export const dismiss = mutation({
  args: { noteId: v.id("voiceNotes") },
  handler: async (ctx, args) => {
    const row = await ctx.db.get(args.noteId);
    if (!row) return;
    const member = await requireMember(ctx, row.workspaceId);
    if (row.memberId !== member._id) return;
    if (row.storageId) await ctx.storage.delete(row.storageId);
    await ctx.db.delete(row._id);
  },
});

export const forTranscribe = internalQuery({
  args: { noteId: v.id("voiceNotes") },
  handler: async (ctx, args) => {
    const row = await ctx.db.get(args.noteId);
    if (!row) return null;
    const member = await ctx.db.get(row.memberId);
    return { ...row, author: member?.name ?? "You" };
  },
});

export const finish = internalMutation({
  args: {
    noteId: v.id("voiceNotes"),
    title: v.optional(v.string()),
    text: v.optional(v.string()),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const row = await ctx.db.get(args.noteId);
    if (!row) return;
    if (row.storageId) await ctx.storage.delete(row.storageId);
    if (args.error || !args.text) {
      await ctx.db.patch(row._id, { status: "failed", error: args.error ?? "We could not hear enough speech.", storageId: undefined });
      return;
    }
    const member = await ctx.db.get(row.memberId);
    const sourceId = await notesSource(ctx, row.workspaceId);
    await ctx.db.insert("sourceItems", {
      workspaceId: row.workspaceId,
      sourceId,
      externalId: `voice-${row._id}`,
      title: args.title?.trim() ? `Voice note: ${args.title.trim()}` : "Voice note",
      text: args.text,
      author: member?.name ?? "You",
      createdAt: row.createdAt,
    });
    await ctx.db.delete(row._id);
  },
});

export const transcribe = internalAction({
  args: { noteId: v.id("voiceNotes") },
  handler: async (ctx, args) => {
    const note = await ctx.runQuery(internal.voiceNotes.forTranscribe, args);
    if (!note || note.status !== "processing" || !note.storageId) return;
    try {
      const provider = await currentProvider(ctx, note.workspaceId, "scan", true);
      if (provider !== "google") {
        throw new ConvexError("Voice notes need Gemini to listen. Add a Gemini key in Settings > Model, or paste your notes instead.");
      }
      const blob = await ctx.storage.get(note.storageId);
      if (!blob) throw new ConvexError("The recording is missing. Record it again.");
      const { output } = await structured(ctx, note.workspaceId, "scan", {
        instructions: TRANSCRIBE,
        prompt: "Transcribe this voice note.",
        schema: z.object({ text: z.string(), title: z.string() }),
        files: [{ data: new Uint8Array(await blob.arrayBuffer()), mediaType: note.mimeType }],
        media: true,
      });
      const text = output.text.trim();
      if (text.length < MIN_TEXT) throw new ConvexError("We could not hear enough speech. Talk for at least half a minute.");
      await ctx.runMutation(internal.voiceNotes.finish, { noteId: note._id, title: output.title.slice(0, 80), text: text.slice(0, 20000) });
    } catch (error) {
      const message = error instanceof ConvexError ? String(error.data) : describeError(error);
      await ctx.runMutation(internal.voiceNotes.finish, { noteId: note._id, error: message });
    }
  },
});
