"use client";

import { useState } from "react";
import { ChoiceChip, Field, Input, Select } from "@/components/ui/field";

/**
 * The JEE (January) a student is on course for: the school year runs April to March, Class 12 students and
 * droppers sit the next January's JEE, Class 11 students the one after.
 */
export function suggestedExamYear(classStatus: string | null | undefined, today = new Date()) {
  const academicYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1;
  return classStatus === "class_11" ? academicYear + 2 : academicYear + 1;
}

type Profile = {
  classStatus?: string | null;
  targetExam?: string | null;
  targetYear?: number | null;
  prepLevel?: string | null;
  dailyStudyHours?: number | null;
  preferredLanguage?: string | null;
  weakSubjects?: string[] | null;
};

function Group({ legend, hint, error, children }: { legend: string; hint?: string; error?: string[]; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-2.5">
      <legend className="text-sm font-medium text-fg">{legend}</legend>
      {hint && <p className="-mt-1 text-[13px] text-fg-subtle">{hint}</p>}
      {children}
      {error?.[0] && (
        <p className="text-[13px] text-danger" role="alert">
          {error[0]}
        </p>
      )}
    </fieldset>
  );
}

/** Shared by onboarding and settings. */
export function ProfileFields({ profile = {}, errors = {} }: { profile?: Profile; errors?: Record<string, string[]> }) {
  const year = new Date().getFullYear();
  const [examYear, setExamYear] = useState(String(profile.targetYear ?? suggestedExamYear(profile.classStatus)));
  const [yearChosen, setYearChosen] = useState(!!profile.targetYear);
  return (
    <div
      className="space-y-7"
      onChange={(e) => {
        // Until the student picks an exam year themselves, keep it in step with their class.
        const input = e.target as HTMLInputElement;
        if (input.name === "classStatus" && !yearChosen) setExamYear(String(suggestedExamYear(input.value)));
      }}
    >
      <Group legend="Where are you in school?" error={errors.classStatus}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <ChoiceChip name="classStatus" value="class_11" label="Class 11" defaultChecked={profile.classStatus === "class_11"} required />
          <ChoiceChip name="classStatus" value="class_12" label="Class 12" defaultChecked={profile.classStatus === "class_12"} />
          <ChoiceChip name="classStatus" value="dropper" label="12th pass / dropper" defaultChecked={profile.classStatus === "dropper"} />
        </div>
      </Group>
      <Group legend="What are you aiming for?" error={errors.targetExam}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <ChoiceChip name="targetExam" value="jee_main" label="JEE Main" description="NITs, IIITs and other JEE Main institutes" defaultChecked={profile.targetExam === "jee_main"} required />
          <ChoiceChip name="targetExam" value="jee_main_advanced" label="JEE Main + Advanced" description="Includes IIT preparation" defaultChecked={profile.targetExam === "jee_main_advanced"} />
        </div>
      </Group>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="targetYear" label="Exam year" error={errors.targetYear}>
          <Select
            id="targetYear"
            name="targetYear"
            value={examYear}
            onChange={(e) => {
              setExamYear(e.target.value);
              setYearChosen(true);
            }}
          >
            {[0, 1, 2, 3].map((d) => (
              <option key={d} value={year + d}>
                {year + d}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="dailyStudyHours" label="Hours you can study per day" hint="Be realistic — plans built on it should be doable." error={errors.dailyStudyHours}>
          <Input id="dailyStudyHours" name="dailyStudyHours" type="number" min={0.5} max={16} step={0.5} defaultValue={profile.dailyStudyHours ?? 4} required />
        </Field>
      </div>
      <Group legend="How prepared do you feel right now?" error={errors.prepLevel}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <ChoiceChip name="prepLevel" value="beginner" label="Just starting" description="New to JEE-level problems" defaultChecked={profile.prepLevel === "beginner"} required />
          <ChoiceChip name="prepLevel" value="intermediate" label="Some practice" description="Comfortable with basics" defaultChecked={profile.prepLevel === "intermediate"} />
          <ChoiceChip name="prepLevel" value="advanced" label="Strong" description="Solving advanced problems" defaultChecked={profile.prepLevel === "advanced"} />
        </div>
      </Group>
      <Group legend="Which subjects feel weakest?" hint="Optional — choose any." error={errors.weakSubjects}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            ["physics", "Physics"],
            ["chemistry", "Chemistry"],
            ["mathematics", "Mathematics"],
          ].map(([value, label]) => (
            <ChoiceChip key={value} type="checkbox" name="weakSubjects" value={value} label={label!} defaultChecked={profile.weakSubjects?.includes(value!)} />
          ))}
        </div>
      </Group>
      <Field
        id="preferredLanguage"
        label="Preferred language for the AI tutor"
        hint="Lessons and notes are in English for now; the tutor can explain in Hindi or Hinglish."
        error={errors.preferredLanguage}
      >
        <Select id="preferredLanguage" name="preferredLanguage" defaultValue={profile.preferredLanguage ?? "en"}>
          <option value="en">English</option>
          <option value="hinglish">Hinglish</option>
          <option value="hi">हिन्दी (Hindi)</option>
        </Select>
      </Field>
    </div>
  );
}
