import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
// Chemistry notation (\ce{…}, \pu{…}) for every renderer of course content.
import "katex/contrib/mhchem";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { cn } from "@/lib/cn";

const components: Components = {
  a({ href = "", children }) {
    if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
    const safe = /^https?:\/\//i.test(href) ? href : undefined;
    return (
      <a href={safe} target="_blank" rel="noopener noreferrer nofollow">
        {children}
      </a>
    );
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
  img() {
    return null; // Content and AI answers never embed remote images.
  },
};

/**
 * Markdown + LaTeX renderer shared by lessons, notes, questions and AI answers. Raw HTML is not rendered,
 * links are restricted to internal paths and http(s), and KaTeX runs with `trust: false`.
 */
export function Markdown({ children, className, compact }: { children: string; className?: string; compact?: boolean }) {
  return (
    <div className={cn("prose-content", compact && "prose-compact", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: "ignore", trust: false }]]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** Single-line markdown (option labels, titles) without paragraph margins. */
export function InlineMarkdown({ children, className }: { children: string; className?: string }) {
  return <Markdown className={cn("[&_p]:inline [&>*+*]:mt-0", className)}>{children}</Markdown>;
}
