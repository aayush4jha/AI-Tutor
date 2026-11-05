"use client";

import { AlertTriangle, ArrowUp, BookOpen, Calculator, Check, Flag, ImagePlus, Loader2, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flagAnswerAction } from "@/app/(app)/doubts/actions";
import { Dialog } from "@/components/client/confirm-dialog";
import { Markdown } from "@/components/content/markdown";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Select, Textarea } from "@/components/ui/field";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  status: "complete" | "error" | "refused" | "streaming";
  attachments: { uploadId: string; mimeType: string }[];
  localImage?: string;
  verification: { expression: string; result?: string; error?: string }[];
  sources: { title: string; href: string; kind: string }[];
  errorCode?: string | null;
  flagged?: boolean;
};

export type AnswerModeOption = { value: string; label: string; short: string };
type Topic = { id: string; name: string; chapterName: string; subjectName: string };

const KIND_LABEL: Record<string, string> = { lesson: "Lesson", concept_notes: "Notes", formula_sheet: "Formula sheet", revision_notes: "Revision notes" };

export function DoubtChat({
  sessionId: initialSessionId,
  initialMessages,
  topics,
  modes,
  aiConfigured,
  remaining: initialRemaining,
  limit,
  prefill,
  sessionTopic,
}: {
  sessionId: string | null;
  initialMessages: ChatMessage[];
  topics: Topic[];
  modes: AnswerModeOption[];
  aiConfigured: boolean;
  remaining: number;
  limit: number;
  prefill: { questionId: string | null; topicId: string | null; label: string | null };
  sessionTopic: string | null;
}) {
  const router = useRouter();
  const [sessionId, setSessionId] = useState(initialSessionId);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [text, setText] = useState("");
  const [mode, setMode] = useState(prefill.questionId ? "hint" : "step_by_step");
  const [topicId, setTopicId] = useState(prefill.topicId ?? "");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState(initialRemaining);
  const [lastRequest, setLastRequest] = useState<FormData | null>(null);
  const [flagging, setFlagging] = useState<string | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  const attach = (file: File | null) => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(file ? URL.createObjectURL(file) : null);
    setImage(file);
  };

  const patchLast = (patch: (m: ChatMessage) => ChatMessage) =>
    setMessages((all) => {
      const copy = [...all];
      const i = copy.length - 1;
      if (i >= 0 && copy[i]!.role === "assistant") copy[i] = patch(copy[i]!);
      return copy;
    });

  async function send(form: FormData, optimistic: ChatMessage | null) {
    setBusy(true);
    setError(null);
    setLastRequest(form);
    setMessages((all) => [
      ...(optimistic ? [...all, optimistic] : all.filter((m, i) => !(i === all.length - 1 && m.role === "assistant" && m.status === "error"))),
      { id: `pending-${Date.now()}`, role: "assistant", content: "", status: "streaming", attachments: [], verification: [], sources: [] },
    ]);
    try {
      const response = await fetch(sessionId ? `/api/doubts/${sessionId}` : "/api/doubts", { method: "POST", body: form });
      if (!response.ok || !response.body) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        setMessages((all) => all.slice(0, -1));
        setError(body?.error ?? "Couldn't reach the tutor. Please try again.");
        return;
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline: number;
        while ((newline = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          if (!line) continue;
          const event = JSON.parse(line) as
            | { type: "session"; sessionId: string; userMessageId: string }
            | { type: "sources"; sources: ChatMessage["sources"] }
            | { type: "text"; text: string }
            | { type: "verification"; record: ChatMessage["verification"][number] }
            | { type: "done"; messageId: string; status: ChatMessage["status"]; truncated: boolean; remaining: number }
            | { type: "error"; message: string; retryable: boolean };
          if (event.type === "session") {
            if (!sessionId) {
              setSessionId(event.sessionId);
              window.history.replaceState(null, "", `/doubts/${event.sessionId}`);
            }
          } else if (event.type === "sources") patchLast((m) => ({ ...m, sources: event.sources }));
          else if (event.type === "text") patchLast((m) => ({ ...m, content: m.content + event.text }));
          else if (event.type === "verification") patchLast((m) => ({ ...m, verification: [...m.verification, event.record] }));
          else if (event.type === "error") setError(event.message);
          else if (event.type === "done") {
            patchLast((m) => ({ ...m, id: event.messageId, status: event.status, errorCode: event.truncated ? "max_tokens" : m.errorCode }));
            setRemaining(event.remaining);
          }
        }
      }
      router.refresh();
    } catch {
      patchLast((m) => ({ ...m, status: "error" }));
      setError("The connection dropped. If an answer was generating, it will appear when you reopen this conversation.");
    } finally {
      setBusy(false);
    }
  }

  function submit() {
    if (busy || (!text.trim() && !image)) return;
    const form = new FormData();
    form.set("text", text.trim());
    form.set("answerMode", mode);
    if (!sessionId) {
      if (topicId) form.set("topicId", topicId);
      if (prefill.questionId) form.set("questionId", prefill.questionId);
    }
    if (image) form.set("image", image);
    const optimistic: ChatMessage = {
      id: `local-${Date.now()}`,
      role: "user",
      content: text.trim(),
      status: "complete",
      attachments: [],
      localImage: preview ?? undefined,
      verification: [],
      sources: [],
    };
    setText("");
    setImage(null);
    setPreview(null); // the optimistic message keeps showing this object URL
    if (fileInput.current) fileInput.current.value = "";
    void send(form, optimistic);
  }

  const empty = messages.length === 0;
  return (
    <div className="flex min-h-[calc(100dvh-12rem)] flex-col">
      {sessionTopic && <p className="mb-4 text-[13px] text-fg-muted">Topic: {sessionTopic}</p>}
      <div className="flex-1 space-y-6">
        {empty && (
          <div className="rounded-[16px] border border-dashed border-border-strong px-6 py-10 text-center">
            <p className="font-serif text-xl font-semibold">What are you stuck on?</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-fg-muted">
              Type the problem or attach a clear photo of it. Say where you got stuck — the tutor explains the idea, checks its arithmetic with a
              calculator, and points you to the lesson behind it.
            </p>
          </div>
        )}
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <div className="max-w-[85%] space-y-2 rounded-[16px] rounded-br-[6px] bg-surface-3 px-4 py-3">
                {(m.localImage || m.attachments[0]) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.localImage ?? `/api/uploads/${m.attachments[0]!.uploadId}`}
                    alt="Attached problem"
                    className="max-h-64 rounded-[10px] border border-border object-contain"
                  />
                )}
                {m.content && <p className="text-[15px] whitespace-pre-wrap">{m.content}</p>}
              </div>
            </div>
          ) : (
            <AssistantMessage key={m.id} message={m} onFlag={() => setFlagging(m.id)} />
          ),
        )}
        {error && (
          <Callout
            tone="danger"
            title={error}
            action={
              lastRequest && !busy ? (
                <Button size="sm" variant="secondary" onClick={() => void send(lastRequest, null)}>
                  <RotateCcw aria-hidden className="size-3.5" />
                  Retry
                </Button>
              ) : undefined
            }
          />
        )}
        <div ref={bottom} />
      </div>

      <div className="sticky bottom-16 mt-6 lg:bottom-4">
        {!aiConfigured ? (
          <Callout tone="warning" title="The AI tutor isn't configured on this server yet">
            An administrator needs to add an AI provider key. Lessons, notes, practice and tests all work without it.
          </Callout>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="rounded-[18px] border border-border bg-surface p-3 shadow-pop"
          >
            {prefill.label && !sessionId && (
              <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                <BookOpen aria-hidden className="size-3.5" />
                {prefill.label}
              </p>
            )}
            {preview && (
              <div className="relative mb-2 inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Image to attach" className="h-20 rounded-[10px] border border-border object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    attach(null);
                    if (fileInput.current) fileInput.current.value = "";
                  }}
                  aria-label="Remove image"
                  className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-fg text-bg"
                >
                  <X aria-hidden className="size-3.5" />
                </button>
              </div>
            )}
            <label htmlFor="doubt-text" className="sr-only">
              Your question
            </label>
            <Textarea
              id="doubt-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
              }}
              placeholder={sessionId ? "Ask a follow-up…" : "e.g. A ball is thrown up at 20 m/s from a 25 m tower. Why do I get a negative time?"}
              className="min-h-20 resize-none border-0 bg-transparent px-1 focus:ring-0"
              maxLength={4000}
            />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                id="doubt-image"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  if (f && f.size > 5 * 1024 * 1024) {
                    setError("Images must be 5 MB or smaller.");
                    return;
                  }
                  attach(f);
                }}
              />
              <label htmlFor="doubt-image" className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] px-2.5 text-sm text-fg-muted hover:bg-surface-2 hover:text-fg">
                <ImagePlus aria-hidden className="size-4" />
                <span className="hidden sm:inline">Photo</span>
              </label>
              <label htmlFor="answer-mode" className="sr-only">
                Answer mode
              </label>
              <Select id="answer-mode" value={mode} onChange={(e) => setMode(e.target.value)} className="h-9 w-auto max-w-[13rem] text-sm">
                {modes.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </Select>
              {!sessionId && !prefill.questionId && (
                <>
                  <label htmlFor="doubt-topic" className="sr-only">
                    Topic
                  </label>
                  <Select id="doubt-topic" value={topicId} onChange={(e) => setTopicId(e.target.value)} className="h-9 w-auto max-w-[14rem] text-sm">
                    <option value="">Any topic</option>
                    {topics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </Select>
                </>
              )}
              <span className="ml-auto hidden text-xs text-fg-subtle sm:inline" style={{ fontVariantNumeric: "tabular-nums" }}>
                {remaining} of {limit} left today
              </span>
              <Button type="submit" size="sm" disabled={busy || (!text.trim() && !image) || remaining <= 0} aria-label="Send">
                {busy ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <ArrowUp aria-hidden className="size-4" />}
                Send
              </Button>
            </div>
            {remaining <= 0 && <p className="mt-2 text-xs text-warning">You&apos;ve used today&apos;s AI doubts. Lessons, notes and practice are unlimited.</p>}
          </form>
        )}
      </div>

      <FlagDialog messageId={flagging} onClose={() => setFlagging(null)} onFlagged={(id) => setMessages((all) => all.map((m) => (m.id === id ? { ...m, flagged: true } : m)))} />
    </div>
  );
}

function AssistantMessage({ message: m, onFlag }: { message: ChatMessage; onFlag: () => void }) {
  const thinking = m.status === "streaming" && !m.content;
  return (
    <article className="space-y-3" aria-busy={m.status === "streaming"}>
      <div className="flex items-center gap-2 text-xs font-semibold text-fg-subtle">
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-primary text-[11px] text-primary-fg">AI</span>
        Tutor
        {thinking && (
          <span className="inline-flex items-center gap-1.5 font-normal">
            <Loader2 aria-hidden className="size-3.5 animate-spin" />
            Thinking it through…
          </span>
        )}
      </div>
      {m.content && <Markdown className="text-[15px]">{m.content}</Markdown>}
      {m.status === "refused" && <p className="text-sm text-fg-muted">This request was declined by the AI provider&apos;s safety system.</p>}
      {m.status === "error" && (
        <p className="flex items-center gap-1.5 text-sm text-danger">
          <AlertTriangle aria-hidden className="size-4" />
          This answer didn&apos;t complete{m.content ? " — what you see may be partial" : ""}.
        </p>
      )}
      {m.errorCode === "max_tokens" && <p className="text-sm text-warning">The answer was cut short. Ask the tutor to continue.</p>}
      {m.verification.length > 0 && (
        <details className="group rounded-[12px] border border-border bg-surface-2/60 px-3 py-2 text-sm">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-fg-muted [&::-webkit-details-marker]:hidden">
            <Calculator aria-hidden className="size-4 text-success" />
            {m.verification.filter((v) => !v.error).length} calculation{m.verification.length === 1 ? "" : "s"} checked with a calculator
          </summary>
          <ul className="mt-2 space-y-1 font-mono text-[12.5px]">
            {m.verification.map((v, i) => (
              <li key={i} className="flex flex-wrap gap-x-2">
                <span className="text-fg-muted">{v.expression}</span>
                {v.error ? <span className="text-danger">→ error: {v.error}</span> : <span className="text-fg">= {v.result}</span>}
              </li>
            ))}
          </ul>
        </details>
      )}
      {m.sources.length > 0 && m.status !== "streaming" && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-fg-subtle">Related material:</span>
          {m.sources.map((s) => (
            <Link key={s.href + s.title} href={s.href} className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-xs hover:border-border-strong">
              <BookOpen aria-hidden className="size-3" />
              {KIND_LABEL[s.kind] ?? s.kind}: {s.title}
            </Link>
          ))}
        </div>
      )}
      {m.status === "complete" && !m.id.startsWith("pending") && (
        <div>
          {m.flagged ? (
            <span className="inline-flex items-center gap-1 text-xs text-fg-subtle">
              <Check aria-hidden className="size-3.5" />
              Reported for review
            </span>
          ) : (
            <button type="button" onClick={onFlag} className="inline-flex items-center gap-1 text-xs text-fg-subtle hover:text-fg">
              <Flag aria-hidden className="size-3.5" />
              Report a problem with this answer
            </button>
          )}
        </div>
      )}
    </article>
  );
}

function FlagDialog({ messageId, onClose, onFlagged }: { messageId: string | null; onClose: () => void; onFlagged: (id: string) => void }) {
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <Dialog open={!!messageId} onClose={onClose} title="Report this answer" description="A subject reviewer will check it. Tell us what looks wrong (optional).">
      <Textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. The final answer should be 45 m, not 40 m." maxLength={500} />
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={pending}
          onClick={async () => {
            if (!messageId) return;
            setPending(true);
            const r = await flagAnswerAction(messageId, reason);
            setPending(false);
            if (!r.ok) return setError(r.error);
            onFlagged(messageId);
            setReason("");
            onClose();
          }}
        >
          {pending ? "Sending…" : "Report"}
        </Button>
      </div>
    </Dialog>
  );
}
