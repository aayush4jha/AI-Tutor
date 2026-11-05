import katex from "katex";
// Chemistry notation (\ce{…}, \pu{…}) for every renderer of course content.
import "katex/contrib/mhchem";
import type { Root } from "mdast";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit } from "unist-util-visit";

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

export type MathIssue = { expression: string; message: string };

/** Parses markdown exactly as the renderer does and renders every math node with KaTeX. */
export function findMathIssues(markdown: string): MathIssue[] {
  const tree = parser.parse(markdown) as Root;
  const issues: MathIssue[] = [];
  visit(tree, (node) => {
    if (node.type === "math" || node.type === "inlineMath") {
      const expression = (node as { value: string }).value;
      try {
        katex.renderToString(expression, {
          throwOnError: true,
          displayMode: node.type === "math",
          strict: "error",
        });
      } catch (error) {
        issues.push({ expression, message: error instanceof Error ? error.message : String(error) });
      }
    }
  });
  // A lone `$` left in text usually means an unbalanced delimiter.
  visit(tree, "text", (node) => {
    if (node.value.includes("$")) {
      issues.push({ expression: node.value.slice(0, 80), message: "Unmatched `$` delimiter in text" });
    }
  });
  return issues;
}

/** Plain text of a markdown document (math kept as its LaTeX source). Used for search indexing. */
export function markdownToPlainText(markdown: string): string {
  const tree = parser.parse(markdown) as Root;
  const parts: string[] = [];
  // Join leaf values with spaces so adjacent blocks ("Heading" + "Paragraph") don't run together.
  visit(tree, (node) => {
    if (node.type === "text" || node.type === "inlineCode" || node.type === "inlineMath" || node.type === "math") {
      parts.push((node as { value: string }).value);
    }
  });
  return parts.join(" ").replace(/\s+/g, " ").trim();
}
