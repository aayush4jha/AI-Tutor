"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveQuestionDraftAction } from "@/app/admin/actions";
import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { QUESTION_TYPE_LABEL, QUESTION_TYPES, type QuestionDraft } from "@/lib/content/question-schemas";

const LABELS = ["A", "B", "C", "D"] as const;

function Preview({ text }: { text: string }) {
  return (
    <div className="min-h-10 rounded-[10px] border border-dashed border-border bg-surface-2/40 px-3 py-2">
      {text.trim() ? <Markdown compact className="text-[14px]">{text}</Markdown> : <p className="text-xs text-fg-subtle">Preview</p>}
    </div>
  );
}

export function QuestionEditor({ questionId, versionId, initial }: { questionId: string; versionId: string; initial: QuestionDraft }) {
  const router = useRouter();
  const [q, setQ] = useState<QuestionDraft>({
    ...initial,
    options: initial.options.length ? initial.options : LABELS.map((label) => ({ label, body: "", isCorrect: false })),
  });
  const [pending, start] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; message: string; fieldErrors?: Record<string, string[]> } | null>(null);
  const set = <K extends keyof QuestionDraft>(key: K, value: QuestionDraft[K]) => setQ((x) => ({ ...x, [key]: value }));
  const isChoice = q.type === "single_correct" || q.type === "multiple_correct";
  const err = (k: string) => result?.fieldErrors?.[k]?.[0];

  const save = () =>
    start(async () => {
      const payload = {
        ...q,
        options: isChoice ? q.options : [],
        numericAnswer: isChoice ? null : q.numericAnswer,
        numericTolerance: q.type === "numerical" ? q.numericTolerance : null,
      };
      const r = await saveQuestionDraftAction(questionId, versionId, payload);
      setResult(r.ok ? { ok: true, message: "Draft saved." } : { ok: false, message: r.error, fieldErrors: r.fieldErrors });
      if (r.ok) router.refresh();
    });

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Field id="type" label="Type">
          <Select id="type" value={q.type} onChange={(e) => set("type", e.target.value as QuestionDraft["type"])}>
            {QUESTION_TYPES.map((t) => (
              <option key={t} value={t}>{QUESTION_TYPE_LABEL[t]}</option>
            ))}
          </Select>
        </Field>
        <Field id="difficulty" label="Difficulty (1–5)" error={err("difficulty")}>
          <Input id="difficulty" type="number" min={1} max={5} value={q.difficulty} onChange={(e) => set("difficulty", Number(e.target.value))} />
        </Field>
        <Field id="seconds" label="Expected time (s)" error={err("estimatedSeconds")}>
          <Input id="seconds" type="number" min={10} max={3600} value={q.estimatedSeconds} onChange={(e) => set("estimatedSeconds", Number(e.target.value))} />
        </Field>
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">Exams</legend>
          {(["jee_main", "jee_advanced"] as const).map((e) => (
            <label key={e} className="mr-4 inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={q.exams.includes(e)}
                onChange={(ev) => set("exams", ev.target.checked ? [...q.exams, e] : q.exams.filter((x) => x !== e))}
                className="size-4 accent-[var(--accent)]"
              />
              {e === "jee_main" ? "Main" : "Advanced"}
            </label>
          ))}
          {err("exams") && <p className="text-[13px] text-danger">{err("exams")}</p>}
        </fieldset>
      </div>

      <Field id="stem" label="Question (Markdown + LaTeX)" error={err("stem")}>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Textarea id="stem" rows={6} value={q.stem} onChange={(e) => set("stem", e.target.value)} className="font-mono text-[13px]" />
          <Preview text={q.stem} />
        </div>
      </Field>

      {isChoice ? (
        <fieldset className="space-y-2">
          <legend className="mb-1 text-sm font-medium">Options — tick the correct one{q.type === "multiple_correct" ? "s" : ""}</legend>
          {q.options.map((o, i) => (
            <div key={o.label} className="grid grid-cols-1 items-start gap-2 sm:grid-cols-[auto_1fr_1fr]">
              <label className="mt-2.5 flex items-center gap-2 text-sm">
                <input
                  type={q.type === "multiple_correct" ? "checkbox" : "radio"}
                  name="correct"
                  checked={o.isCorrect}
                  onChange={(e) =>
                    set(
                      "options",
                      q.options.map((x, j) => (q.type === "multiple_correct" ? (j === i ? { ...x, isCorrect: e.target.checked } : x) : { ...x, isCorrect: j === i })),
                    )
                  }
                  className="size-4 accent-[var(--accent)]"
                />
                <span className="font-mono">{o.label}</span>
              </label>
              <Input aria-label={`Option ${o.label}`} value={o.body} onChange={(e) => set("options", q.options.map((x, j) => (j === i ? { ...x, body: e.target.value } : x)))} className="font-mono text-[13px]" />
              <div className="rounded-[10px] border border-dashed border-border px-3 py-2 text-sm">
                {o.body ? <InlineMarkdown>{o.body}</InlineMarkdown> : <span className="text-xs text-fg-subtle">Preview</span>}
              </div>
            </div>
          ))}
          {err("options") && <p className="text-[13px] text-danger">{err("options")}</p>}
        </fieldset>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field id="answer" label="Answer" error={err("numericAnswer")}>
            <Input id="answer" type="number" step="any" value={q.numericAnswer ?? ""} onChange={(e) => set("numericAnswer", e.target.value === "" ? null : Number(e.target.value))} />
          </Field>
          {q.type === "numerical" && (
            <Field id="tolerance" label="Accepted ± tolerance" error={err("numericTolerance")}>
              <Input id="tolerance" type="number" step="any" min={0} value={q.numericTolerance ?? ""} onChange={(e) => set("numericTolerance", e.target.value === "" ? null : Number(e.target.value))} />
            </Field>
          )}
          <Field id="unit" label="Unit (optional)">
            <Input id="unit" value={q.answerUnit ?? ""} onChange={(e) => set("answerUnit", e.target.value || null)} />
          </Field>
        </div>
      )}

      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-medium">Hints, gentlest first</legend>
        {q.hints.map((h, i) => (
          <div key={i} className="flex gap-2">
            <Input aria-label={`Hint ${i + 1}`} value={h} onChange={(e) => set("hints", q.hints.map((x, j) => (j === i ? e.target.value : x)))} className="font-mono text-[13px]" />
            <Button size="sm" variant="ghost" onClick={() => set("hints", q.hints.filter((_, j) => j !== i))} aria-label={`Remove hint ${i + 1}`}>
              <Trash2 aria-hidden className="size-4" />
            </Button>
          </div>
        ))}
        {q.hints.length < 6 && (
          <Button size="sm" variant="secondary" onClick={() => set("hints", [...q.hints, ""])}>
            <Plus aria-hidden className="size-3.5" /> Add hint
          </Button>
        )}
        {err("hints") && <p className="text-[13px] text-danger">{err("hints")}</p>}
      </fieldset>

      <Field id="solution" label="Worked solution" error={err("solution")}>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Textarea id="solution" rows={10} value={q.solution} onChange={(e) => set("solution", e.target.value)} className="font-mono text-[13px]" />
          <Preview text={q.solution} />
        </div>
      </Field>
      <Field id="alt" label="Alternative method or shortcut (optional)">
        <Textarea id="alt" rows={4} value={q.alternativeSolution ?? ""} onChange={(e) => set("alternativeSolution", e.target.value || null)} className="font-mono text-[13px]" />
      </Field>
      <Field id="mistakes" label="Common mistakes (one per line)">
        <Textarea
          id="mistakes"
          rows={3}
          value={q.commonMistakes.join("\n")}
          onChange={(e) => set("commonMistakes", e.target.value.split("\n").filter((x) => x.trim()))}
          className="font-mono text-[13px]"
        />
      </Field>
      <Field id="note" label="Change note" hint="Required before submitting for review." error={err("changeNote")}>
        <Input id="note" value={q.changeNote ?? ""} onChange={(e) => set("changeNote", e.target.value || null)} maxLength={500} />
      </Field>

      {result && (
        <Callout tone={result.ok ? "success" : "danger"} title={result.message}>
          {result.fieldErrors?.form && <p>{result.fieldErrors.form[0]}</p>}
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
