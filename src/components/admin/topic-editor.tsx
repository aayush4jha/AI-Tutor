"use client";

import { useActionState } from "react";
import { updateTopicAction } from "@/app/admin/actions";
import { SubmitButton } from "@/components/client/submit-button";
import { Field, Input, Select } from "@/components/ui/field";

type Topic = { id: string; name: string; difficulty: number; estimatedMinutes: number; availability: string; prerequisiteIds: string[] };

export function TopicEditor({ topic, chapterId, siblings, disabled }: { topic: Topic; chapterId: string; siblings: { id: string; name: string }[]; disabled: boolean }) {
  const [state, action] = useActionState(updateTopicAction.bind(null, topic.id, chapterId), { ok: true, data: undefined });
  return (
    <form action={action} className="space-y-4">
      <fieldset disabled={disabled} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_110px_130px_170px]">
          <Field id={`name-${topic.id}`} label="Name">
            <Input id={`name-${topic.id}`} name="name" defaultValue={topic.name} required />
          </Field>
          <Field id={`diff-${topic.id}`} label="Difficulty">
            <Select id={`diff-${topic.id}`} name="difficulty" defaultValue={String(topic.difficulty)}>
              {[1, 2, 3, 4, 5].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
          <Field id={`mins-${topic.id}`} label="Minutes">
            <Input id={`mins-${topic.id}`} name="estimatedMinutes" type="number" min={5} max={600} defaultValue={topic.estimatedMinutes} />
          </Field>
          <Field id={`avail-${topic.id}`} label="Availability">
            <Select id={`avail-${topic.id}`} name="availability" defaultValue={topic.availability}>
              <option value="planned">Planned</option>
              <option value="in_development">In preparation</option>
              <option value="available">Available</option>
            </Select>
          </Field>
        </div>
        {siblings.length > 0 && (
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Prerequisites (same chapter)</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {siblings.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="prerequisiteIds" value={s.id} defaultChecked={topic.prerequisiteIds.includes(s.id)} className="size-4 accent-[var(--accent)]" />
                  {s.name}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {!disabled && (
          <div className="flex items-center gap-3">
            <SubmitButton size="sm" pendingLabel="Saving…">
              Save topic
            </SubmitButton>
            {state.ok && state.message && <span className="text-sm text-success">{state.message}</span>}
            {!state.ok && <span className="text-sm text-danger">{state.error}</span>}
          </div>
        )}
      </fieldset>
    </form>
  );
}
