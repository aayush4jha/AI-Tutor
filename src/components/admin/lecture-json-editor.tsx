"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveContentDraftAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Field, Input, Textarea } from "@/components/ui/field";
import { lectureBodySchema } from "@/lib/content/lecture-schema";

/** Lecture scripts are edited as validated JSON (scenes, board items, narration cues); the preview updates on save. */
export function LectureJsonEditor({ versionId, initial }: { versionId: string; initial: { title: string; body: unknown; changeNote: string | null } }) {
  const router = useRouter();
  const [title, setTitle] = useState(initial.title);
  const [changeNote, setChangeNote] = useState(initial.changeNote ?? "");
  const [json, setJson] = useState(JSON.stringify(initial.body, null, 2));
  const [result, setResult] = useState<{ ok: boolean; message: string; issues?: string[] } | null>(null);
  const [pending, start] = useTransition();

  const save = () =>
    start(async () => {
      let body: unknown;
      try {
        body = JSON.parse(json);
      } catch (error) {
        return setResult({ ok: false, message: `Not valid JSON: ${(error as Error).message}` });
      }
      const parsed = lectureBodySchema.safeParse(body);
      if (!parsed.success) {
        return setResult({ ok: false, message: "The script has problems:", issues: parsed.error.issues.slice(0, 12).map((i) => `${i.path.join(".")}: ${i.message}`) });
      }
      const r = await saveContentDraftAction(versionId, { title, body: parsed.data, changeNote: changeNote || null });
      setResult(r.ok ? { ok: true, message: "Draft saved — the preview below now shows it." } : { ok: false, message: r.error });
      if (r.ok) router.refresh();
    });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="lecture-title" label="Title">
          <Input id="lecture-title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field>
        <Field id="lecture-note" label="Change note" hint="Required before submitting for review.">
          <Input id="lecture-note" value={changeNote} onChange={(e) => setChangeNote(e.target.value)} maxLength={500} />
        </Field>
      </div>
      <Field id="lecture-json" label="Script (JSON)" hint="Narration must be plain spoken English — maths in words. Board items carry the LaTeX.">
        <Textarea id="lecture-json" value={json} onChange={(e) => setJson(e.target.value)} rows={24} spellCheck={false} className="font-mono text-[12px] leading-relaxed" />
      </Field>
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
      <div className="flex justify-end">
        <Button onClick={save} disabled={pending}>
          {pending ? "Saving…" : "Save draft"}
        </Button>
      </div>
    </div>
  );
}
