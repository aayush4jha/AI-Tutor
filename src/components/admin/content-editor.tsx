"use client";

import { ArrowDown, ArrowUp, Eye, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveContentDraftAction } from "@/app/admin/actions";
import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Field, Input, Textarea } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import type { ContentKind, LessonBody, LessonSection } from "@/lib/content/schemas";

type Section = LessonSection & { plotJson?: string };
const LABELS = ["A", "B", "C", "D"] as const;

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "section";

function blank(kind: LessonSection["kind"], n: number): Section {
  const id = `${kind}-${n}`;
  switch (kind) {
    case "concept":
      return { kind, id, title: "New concept", markdown: "" };
    case "example":
      return { kind, id, title: "Worked example", problem: "", solution: "" };
    case "check":
      return { kind, id, title: "Quick check", prompt: "", options: LABELS.map((l) => ({ id: l, text: "" })), correctOptionId: "A", explanation: "" };
    case "summary":
      return { kind, id, title: "Summary", markdown: "" };
  }
}

function MarkdownField({ id, label, value, onChange, rows = 6, preview }: { id: string; label: string; value: string; onChange: (v: string) => void; rows?: number; preview: boolean }) {
  return (
    <Field id={id} label={label}>
      <div className={cn("grid gap-3", preview && "lg:grid-cols-2")}>
        <Textarea id={id} value={value} rows={rows} onChange={(e) => onChange(e.target.value)} className="font-mono text-[13px] leading-relaxed" />
        {preview && (
          <div className="min-h-24 rounded-[10px] border border-dashed border-border bg-surface-2/40 px-3 py-2">
            {value.trim() ? <Markdown compact className="text-[14px]">{value}</Markdown> : <p className="text-xs text-fg-subtle">Preview</p>}
          </div>
        )}
      </div>
    </Field>
  );
}

export function ContentEditor({
  versionId,
  kind,
  initial,
}: {
  versionId: string;
  kind: ContentKind;
  initial: { title: string; body: unknown; changeNote: string | null };
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial.title);
  const [changeNote, setChangeNote] = useState(initial.changeNote ?? "");
  const [markdown, setMarkdown] = useState(kind === "lesson" ? "" : ((initial.body as { markdown?: string }).markdown ?? ""));
  const lessonInit = kind === "lesson" ? (initial.body as LessonBody) : { overview: "", sections: [] };
  const [overview, setOverview] = useState(lessonInit.overview);
  const [sections, setSections] = useState<Section[]>(
    lessonInit.sections.map((s) => ({ ...s, plotJson: "plot" in s && s.plot ? JSON.stringify(s.plot, null, 2) : "" })),
  );
  const [open, setOpen] = useState<number | null>(null);
  const [preview, setPreview] = useState(true);
  const [result, setResult] = useState<{ ok: boolean; message: string; issues?: string[] } | null>(null);
  const [pending, startTransition] = useTransition();

  const update = (i: number, patch: Partial<Section>) => setSections((all) => all.map((s, j) => (j === i ? ({ ...s, ...patch } as Section) : s)));
  const move = (i: number, d: number) =>
    setSections((all) => {
      const copy = [...all];
      const [x] = copy.splice(i, 1);
      copy.splice(i + d, 0, x!);
      return copy;
    });

  function buildBody(): { body: unknown; error?: string } {
    if (kind !== "lesson") return { body: { markdown } };
    const out = [];
    for (const s of sections) {
      const { plotJson, ...rest } = s;
      if ((s.kind === "concept" || s.kind === "example") && plotJson?.trim()) {
        try {
          out.push({ ...rest, plot: JSON.parse(plotJson) });
        } catch {
          return { body: null, error: `Section "${s.title}": the graph JSON is not valid.` };
        }
      } else {
        const clean = { ...rest } as Record<string, unknown>;
        delete clean.plot;
        out.push(clean);
      }
    }
    return { body: { overview, sections: out } };
  }

  const save = () =>
    startTransition(async () => {
      const built = buildBody();
      if (built.error) return setResult({ ok: false, message: built.error });
      const r = await saveContentDraftAction(versionId, { title, body: built.body, changeNote: changeNote || null });
      if (r.ok) {
        setResult({ ok: true, message: "Draft saved." });
        router.refresh();
      } else {
        setResult({ ok: false, message: r.error, issues: (r.details?.issues as string[] | undefined) ?? undefined });
      }
    });

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="title" label="Title">
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field>
        <Field id="changeNote" label="Change note" hint="What changed and why — required before submitting for review.">
          <Input id="changeNote" value={changeNote} onChange={(e) => setChangeNote(e.target.value)} maxLength={500} />
        </Field>
      </div>
      <label className="flex items-center gap-2 text-sm text-fg-muted">
        <input type="checkbox" checked={preview} onChange={(e) => setPreview(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        <Eye aria-hidden className="size-4" />
        Live preview
      </label>

      {kind !== "lesson" ? (
        <MarkdownField id="markdown" label="Content (Markdown + LaTeX)" value={markdown} onChange={setMarkdown} rows={28} preview={preview} />
      ) : (
        <>
          <MarkdownField id="overview" label="Overview" value={overview} onChange={setOverview} rows={4} preview={preview} />
          <div className="space-y-3">
            {sections.map((s, i) => (
              <div key={i} className="rounded-[14px] border border-border bg-surface">
                <div className="flex flex-wrap items-center gap-2 px-4 py-3">
                  <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                    <span className="font-mono text-xs text-fg-subtle">{i + 1}</span>
                    <Badge tone="outline">{s.kind}</Badge>
                    <span className="truncate text-sm font-medium">
                      <InlineMarkdown>{s.title || "Untitled"}</InlineMarkdown>
                    </span>
                  </button>
                  <Button size="sm" variant="ghost" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                    <ArrowUp aria-hidden className="size-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => move(i, 1)} disabled={i === sections.length - 1} aria-label="Move down">
                    <ArrowDown aria-hidden className="size-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setSections((all) => all.filter((_, j) => j !== i))} aria-label="Remove section">
                    <Trash2 aria-hidden className="size-4" />
                  </Button>
                </div>
                {open === i && (
                  <div className="space-y-4 border-t border-border px-4 py-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_220px]">
                      <Field id={`t-${i}`} label="Section title">
                        <Input id={`t-${i}`} value={s.title} onChange={(e) => update(i, { title: e.target.value })} />
                      </Field>
                      <Field id={`id-${i}`} label="Section id" hint="Stable kebab-case id">
                        <Input id={`id-${i}`} value={s.id} onChange={(e) => update(i, { id: slug(e.target.value) })} className="font-mono text-[13px]" />
                      </Field>
                    </div>
                    {(s.kind === "concept" || s.kind === "summary") && (
                      <MarkdownField id={`m-${i}`} label="Body" value={s.markdown} onChange={(v) => update(i, { markdown: v })} rows={10} preview={preview} />
                    )}
                    {s.kind === "example" && (
                      <>
                        <MarkdownField id={`p-${i}`} label="Problem" value={s.problem} onChange={(v) => update(i, { problem: v })} preview={preview} />
                        <MarkdownField id={`s-${i}`} label="Solution" value={s.solution} onChange={(v) => update(i, { solution: v })} rows={10} preview={preview} />
                      </>
                    )}
                    {s.kind === "check" && (
                      <>
                        <MarkdownField id={`q-${i}`} label="Question" value={s.prompt} onChange={(v) => update(i, { prompt: v })} rows={3} preview={preview} />
                        {s.options.map((o, oi) => (
                          <div key={o.id} className="flex items-start gap-3">
                            <label className="mt-3 flex items-center gap-1.5 text-sm">
                              <input
                                type="radio"
                                name={`correct-${i}`}
                                checked={s.correctOptionId === o.id}
                                onChange={() => update(i, { correctOptionId: o.id })}
                                className="size-4 accent-[var(--accent)]"
                              />
                              <span className="font-mono">{o.id}</span>
                            </label>
                            <Input
                              aria-label={`Option ${o.id}`}
                              value={o.text}
                              onChange={(e) => update(i, { options: s.options.map((x, xi) => (xi === oi ? { ...x, text: e.target.value } : x)) })}
                              className="font-mono text-[13px]"
                            />
                          </div>
                        ))}
                        <MarkdownField id={`e-${i}`} label="Explanation" value={s.explanation} onChange={(v) => update(i, { explanation: v })} rows={4} preview={preview} />
                      </>
                    )}
                    {(s.kind === "concept" || s.kind === "example") && (
                      <Field id={`plot-${i}`} label="Graph (optional, JSON)" hint='{"xLabel":"t (s)","yLabel":"x (m)","xDomain":[0,4],"yDomain":[0,20],"series":[{"expr":"20*x-5*x^2"}]}'>
                        <Textarea id={`plot-${i}`} value={s.plotJson ?? ""} onChange={(e) => update(i, { plotJson: e.target.value })} rows={4} className="font-mono text-[12px]" />
                      </Field>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(["concept", "example", "check", "summary"] as const).map((k) => (
              <Button
                key={k}
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSections((all) => [...all, blank(k, all.length + 1)]);
                  setOpen(sections.length);
                }}
              >
                <Plus aria-hidden className="size-3.5" />
                {k}
              </Button>
            ))}
          </div>
        </>
      )}

      {result && (
        <Callout tone={result.ok ? "success" : "danger"} title={result.message}>
          {result.issues && (
            <ul className="list-disc pl-5">
              {result.issues.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
        </Callout>
      )}
      <div className="sticky bottom-4 flex justify-end">
        <Button onClick={save} disabled={pending} className="shadow-pop">
          {pending ? "Saving…" : "Save draft"}
        </Button>
      </div>
    </div>
  );
}
