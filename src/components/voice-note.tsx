"use client";

import { useMutation, useQuery } from "convex/react";
import { Mic, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { Button, Notice, Spinner } from "./ui";
import { errorMessage, timeAgo } from "@/lib/format";

const MAX_SECONDS = 300;

/** Record a couple of minutes about your week. The transcript becomes a note the next scan reads. */
export function VoiceNote({ workspaceId, canHear }: { workspaceId: Id<"workspaces">; canHear: boolean }) {
  const uploadUrl = useMutation(api.voiceNotes.uploadUrl);
  const add = useMutation(api.voiceNotes.add);
  const dismiss = useMutation(api.voiceNotes.dismiss);
  const pending = useQuery(api.voiceNotes.pending, { workspaceId });
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);

  useEffect(() => {
    if (recording && seconds >= MAX_SECONDS) recorder.current?.stop();
  }, [recording, seconds]);

  useEffect(() => () => recorder.current?.stream.getTracks().forEach((track) => track.stop()), []);

  async function save(blob: Blob) {
    setSaving(true);
    try {
      const url = await uploadUrl({ workspaceId });
      const response = await fetch(url, { method: "POST", headers: { "Content-Type": blob.type }, body: blob });
      if (!response.ok) throw new Error("upload failed");
      const { storageId } = (await response.json()) as { storageId: Id<"_storage"> };
      await add({ workspaceId, storageId });
    } catch (err) {
      setError(errorMessage(err, "The recording did not upload. Try again."));
    } finally {
      setSaving(false);
    }
  }

  async function start() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find((t) => MediaRecorder.isTypeSupported(t));
      const media = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
      chunks.current = [];
      media.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.current.push(event.data);
      };
      media.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setRecording(false);
        const blob = new Blob(chunks.current, { type: (media.mimeType || "audio/webm").split(";")[0] });
        if (blob.size > 0) void save(blob);
      };
      recorder.current = media;
      setSeconds(0);
      media.start(1000);
      setRecording(true);
    } catch {
      setError("We could not use your microphone. Allow microphone access in your browser, then try again.");
    }
  }

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const processing = pending?.filter((row) => row.status === "processing").length ?? 0;
  const failed = pending?.filter((row) => row.status === "failed") ?? [];

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13px] text-muted">
        Talk for a couple of minutes about what you worked on: what you shipped, what broke, what you decided and why, and any numbers. Your exact words
        become a note, and the recording is deleted.
      </p>
      {!canHear && <Notice tone="error">Voice notes need Gemini to listen. Add a Gemini key in Settings &gt; Model, or move to Pro.</Notice>}
      <div className="flex flex-wrap items-center gap-3">
        {recording ? (
          <Button variant="dark" size="md" onClick={() => recorder.current?.stop()}>
            <Square size={14} strokeWidth={2} fill="currentColor" />
            Stop and save
          </Button>
        ) : (
          <Button size="md" onClick={() => void start()} disabled={saving || !canHear}>
            {saving ? <Spinner /> : <Mic size={14} strokeWidth={1.75} />}
            {saving ? "Saving" : "Record a voice note"}
          </Button>
        )}
        {recording && (
          <span className="flex items-center gap-2 font-mono text-[13px] text-ink" aria-live="polite">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            {time} / 5:00
          </span>
        )}
        {processing > 0 && !recording && (
          <span className="flex items-center gap-2 text-[13px] text-muted" aria-live="polite">
            <Spinner /> Writing down {processing === 1 ? "your voice note" : `${processing} voice notes`}
          </span>
        )}
      </div>
      {error && <Notice tone="error">{error}</Notice>}
      {failed.map((row) => (
        <div key={row._id} className="flex items-start gap-3 rounded-item border border-danger/25 bg-danger-soft px-3 py-2 text-[13px] text-danger">
          <span className="min-w-0 flex-1">
            Voice note from {timeAgo(row.createdAt)}: {row.error}
          </span>
          <button type="button" aria-label="Dismiss" onClick={() => void dismiss({ noteId: row._id })} className="shrink-0 hover:text-ink">
            <X size={14} strokeWidth={1.75} />
          </button>
        </div>
      ))}
    </div>
  );
}
