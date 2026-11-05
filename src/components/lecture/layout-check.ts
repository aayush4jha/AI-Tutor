/**
 * Finds board problems the script validator can't see, because they depend on rendered size: content that
 * runs past the board's edges or out of its column, and diagram labels that overlap or are clipped.
 * Runs in the browser against a settled frame (see RenderStage and e2e/lecture-layout.spec.ts).
 */
const BRAND_CLEARANCE = 40;
const OVERLAP_TOLERANCE = 2;

type Box = { left: number; top: number; right: number; bottom: number };

const inset = (r: DOMRect, by: number): Box => ({ left: r.left + by, top: r.top + by, right: r.right - by, bottom: r.bottom - by });
const overlaps = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
const label = (el: Element) => (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 40);

export function inspectBoardLayout(stage: HTMLElement): string[] {
  const issues: string[] = [];
  const board = stage.getBoundingClientRect();
  const floor = board.bottom - BRAND_CLEARANCE;

  for (const heading of stage.querySelectorAll("h2")) {
    const r = heading.getBoundingClientRect();
    if (r.right > board.right + 1 || r.bottom > floor) issues.push(`heading "${label(heading)}" does not fit on the board`);
  }

  for (const item of stage.querySelectorAll<HTMLElement>("[data-board-item]")) {
    const id = item.dataset.boardItem;
    const box = item.getBoundingClientRect();
    if (box.bottom > floor + 1) issues.push(`${id}: runs ${Math.round(box.bottom - floor)}px past the bottom of the board`);
    if (box.right > board.right + 1) issues.push(`${id}: runs past the right edge of the board`);
    // Formulas, text lines and diagrams must stay inside their own column (KaTeX doesn't wrap).
    for (const part of item.querySelectorAll(".katex-html, p, li, svg, button")) {
      const r = part.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.right > box.right + 1 || r.left < box.left - 1) {
        issues.push(`${id}: "${label(part)}" is wider than its column by ${Math.round(Math.max(r.right - box.right, box.left - r.left))}px`);
      }
    }
    // Display maths scrolls inside its own box rather than spilling out, so compare content and box widths too.
    for (const display of item.querySelectorAll<HTMLElement>(".katex-display")) {
      const hidden = display.scrollWidth - display.clientWidth;
      const source = display.querySelector("annotation")?.textContent?.trim().slice(0, 50) ?? label(display);
      if (hidden > 1) issues.push(`${id}: formula "${source}" is cut off by ${hidden}px`);
    }
    // Diagram labels: inside the diagram and clear of each other.
    for (const svg of item.querySelectorAll("svg")) {
      const frame = svg.getBoundingClientRect();
      const texts = [...svg.querySelectorAll("text")].filter((t) => label(t)).map((t) => ({ t, r: t.getBoundingClientRect() }));
      for (const { t, r } of texts) {
        if (r.left < frame.left - 1 || r.right > frame.right + 1 || r.top < frame.top - 1 || r.bottom > frame.bottom + 1) {
          issues.push(`${id}: label "${label(t)}" is clipped by the diagram edge`);
        }
      }
      // Arrow lines must not run through a label.
      for (const arrow of svg.querySelectorAll("line[marker-end]")) {
        const a = arrow.getBoundingClientRect();
        const hit = texts.find(({ r }) => overlaps(inset(r, OVERLAP_TOLERANCE), { left: a.left - 1, right: a.right + 1, top: a.top, bottom: a.bottom }));
        if (hit) issues.push(`${id}: an arrow runs through the label "${label(hit.t)}"`);
      }
      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          if (overlaps(inset(texts[i]!.r, OVERLAP_TOLERANCE), inset(texts[j]!.r, OVERLAP_TOLERANCE))) {
            issues.push(`${id}: labels "${label(texts[i]!.t)}" and "${label(texts[j]!.t)}" overlap`);
          }
        }
      }
    }
  }
  return issues;
}
