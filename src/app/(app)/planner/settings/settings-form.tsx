"use client";

import { useActionState, useState } from "react";
import { savePlanSettingsAction } from "@/app/(app)/planner/actions";
import { SubmitButton } from "@/components/client/submit-button";
import { Callout } from "@/components/ui/callout";
import { Field, Input, Select } from "@/components/ui/field";
import type { CalendarWindow } from "@/lib/planning/calendar";
import { WEEKDAY_NAMES } from "@/lib/planning/format";
import { PROGRAMME_LABEL, PROGRAMMES, type PlanSettings } from "@/lib/planning/settings";

type WindowRow = CalendarWindow & { value: { from: string; to: string } };

const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function PlanSettingsForm({ settings, windows }: { settings: PlanSettings; windows: WindowRow[] }) {
  const [state, action] = useActionState(savePlanSettingsAction, { ok: true, data: undefined });
  const [days, setDays] = useState<number[]>(settings.classDays);
  const [programme, setProgramme] = useState(settings.programme);
  const errors = state.ok ? {} : (state.fieldErrors ?? {});
  const toggle = (d: number) => setDays((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : cur.length >= 4 ? cur : [...cur, d]));
  const inSchool = programme !== "dropper";
  return (
    <form action={action} className="space-y-8">
      {!state.ok && <Callout tone="danger" title={state.error} />}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="programme" label="Course" error={errors.programme?.[0]}>
          <Select id="programme" name="programme" value={programme} onChange={(e) => setProgramme(e.target.value as PlanSettings["programme"])}>
            {PROGRAMMES.map((p) => (
              <option key={p} value={p}>
                {PROGRAMME_LABEL[p]}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="targetExam" label="Aiming for">
          <Select id="targetExam" name="targetExam" defaultValue={settings.targetExam}>
            <option value="jee_main_advanced">JEE Main and JEE Advanced</option>
            <option value="jee_main">JEE Main only (Advanced-only chapters are left out)</option>
          </Select>
        </Field>
        <Field id="targetYear" label="JEE Main in January of" error={errors.targetYear?.[0]}>
          <Input id="targetYear" name="targetYear" type="number" min={2026} max={2035} defaultValue={settings.targetYear} required />
        </Field>
        <Field id="startDate" label="Course starts on" hint="Teaching begins on this date." error={errors.startDate?.[0]}>
          <Input id="startDate" name="startDate" type="date" defaultValue={settings.startDate} required />
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">Class days</legend>
        <p className="mt-1 text-[13px] text-fg-muted">Choose 3 or 4 days ({days.length} chosen). Spreading them out leaves a practice day after most classes.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {ORDER.map((d) => (
            <label key={d} className="flex cursor-pointer items-center gap-2 rounded-[10px] border border-border-strong px-3 py-2 text-sm has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
              <input type="checkbox" name="classDays" value={d} checked={days.includes(d)} onChange={() => toggle(d)} className="accent-[var(--accent)]" />
              {WEEKDAY_NAMES[d]}
            </label>
          ))}
        </div>
        {(days.length < 3 || errors.classDays) && <p className="mt-2 text-[13px] text-danger">{errors.classDays?.[0] ?? "Choose at least 3 days."}</p>}
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="classStart" label="First class starts at" hint="90-minute classes with a 15-minute break between them.">
          <Input id="classStart" name="classStart" type="time" defaultValue={settings.classStart} required />
        </Field>
        <Field id="classesPerDay" label="Classes per class day">
          <Select id="classesPerDay" name="classesPerDay" defaultValue={String(settings.classesPerDay)}>
            <option value="2">2 classes (3 hours)</option>
            <option value="3">3 classes (4½ hours) — for students not in school</option>
          </Select>
        </Field>
        {inSchool && (
          <>
            <Field id="schoolStart" label="School starts">
              <Input id="schoolStart" name="schoolStart" type="time" defaultValue={settings.school.start} />
            </Field>
            <Field id="schoolEnd" label="School ends">
              <Input id="schoolEnd" name="schoolEnd" type="time" defaultValue={settings.school.end} />
            </Field>
          </>
        )}
      </div>

      <fieldset>
        <legend className="text-sm font-medium">Exams and holidays</legend>
        <p className="mt-1 text-[13px] text-fg-muted">
          These start as estimates from the usual calendar. Change any date to match your school&apos;s date sheet and the official JEE schedule once announced.
        </p>
        <div className="mt-3 divide-y divide-border rounded-[12px] border border-border">
          {windows.map((w) => (
            <div key={w.key} className="grid grid-cols-1 items-center gap-2 px-3 py-2.5 sm:grid-cols-[1fr_auto_auto]">
              <span className="text-sm">{w.title}</span>
              <input type="hidden" name={`window:${w.key}:estimate`} value={`${w.from}|${w.to}`} />
              <label className="flex items-center gap-2 text-[13px] text-fg-muted">
                From
                <Input name={`window:${w.key}:from`} type="date" defaultValue={w.value.from} className="h-9 w-[150px]" aria-label={`${w.title} from`} />
              </label>
              <label className="flex items-center gap-2 text-[13px] text-fg-muted">
                to
                <Input name={`window:${w.key}:to`} type="date" defaultValue={w.value.to} className="h-9 w-[150px]" aria-label={`${w.title} to`} />
              </label>
            </div>
          ))}
        </div>
      </fieldset>

      <SubmitButton pendingLabel="Rebuilding your plan…" disabled={days.length < 3}>
        Save and rebuild plan
      </SubmitButton>
    </form>
  );
}
