import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { Plot } from "@/components/content/plot";
import { cn } from "@/lib/cn";
import { type ContentKind, lessonBodySchema, markdownBodySchema } from "@/lib/content/schemas";

/** Non-interactive render of a content version for reviewers (shows answers to knowledge checks). */
export function ContentPreview({ kind, body }: { kind: ContentKind; body: unknown }) {
  if (kind !== "lesson") {
    const parsed = markdownBodySchema.safeParse(body);
    return parsed.success ? <Markdown>{parsed.data.markdown}</Markdown> : <p className="text-sm text-danger">This version&apos;s structure is invalid.</p>;
  }
  const parsed = lessonBodySchema.safeParse(body);
  if (!parsed.success) return <p className="text-sm text-danger">This version&apos;s structure is invalid.</p>;
  const lesson = parsed.data;
  return (
    <div className="space-y-8">
      <Markdown className="text-fg-muted">{lesson.overview}</Markdown>
      {lesson.sections.map((s, i) => (
        <section key={s.id} className="border-t border-border pt-6">
          <p className="mb-1 font-mono text-xs text-fg-subtle">
            {i + 1}. {s.kind} · {s.id}
          </p>
          <h3 className="mb-3 font-serif text-xl font-semibold">{s.title}</h3>
          {(s.kind === "concept" || s.kind === "summary") && <Markdown>{s.markdown}</Markdown>}
          {s.kind === "example" && (
            <>
              <Markdown>{s.problem}</Markdown>
              <div className="mt-3 rounded-[10px] bg-surface-2 px-4 py-3">
                <p className="mb-1 text-xs font-semibold text-fg-subtle uppercase">Solution</p>
                <Markdown compact>{s.solution}</Markdown>
              </div>
            </>
          )}
          {"plot" in s && s.plot && <Plot spec={s.plot} />}
          {s.kind === "check" && (
            <>
              <Markdown>{s.prompt}</Markdown>
              <ul className="mt-3 grid gap-2">
                {s.options.map((o) => (
                  <li key={o.id} className={cn("flex gap-3 rounded-[10px] border px-3 py-2", o.id === s.correctOptionId ? "border-success/40 bg-success-soft" : "border-border")}>
                    <span className="font-mono text-xs leading-6">{o.id}</span>
                    <InlineMarkdown>{o.text}</InlineMarkdown>
                  </li>
                ))}
              </ul>
              <div className="mt-3 text-sm text-fg-muted">
                <Markdown compact>{s.explanation}</Markdown>
              </div>
            </>
          )}
        </section>
      ))}
    </div>
  );
}
