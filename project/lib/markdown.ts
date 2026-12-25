import type { PostBlock } from "./posts";

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*+/g, "");
const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

/**
 * Turns an article written in Markdown into the blocks the article page draws.
 * It knows headings (##), paragraphs, - lists, 1. steps, tables, **bold**, *italics* and [links](/address).
 * Everything under "## Frequently asked questions" becomes the question list, one ### per question.
 */
export function article(md: string): { blocks: PostBlock[]; faqs: { q: string; a: string }[] } {
  if (/\[VERIFY/i.test(md)) throw new Error("An article still has a [VERIFY] note in it");
  const [body, faq = ""] = md.trim().split(/^## Frequently asked questions\s*$/m);
  const faqs = faq
    .split(/^### /m)
    .slice(1)
    .map((part) => {
      const [q, ...a] = part.trim().split("\n");
      return { q, a: plain(a.join(" ").trim()) };
    });
  let heading = "";
  const blocks = body
    .trim()
    .split(/\n\s*\n/)
    .map((chunk): PostBlock => {
      const lines = chunk.trim().split("\n");
      if (lines[0].startsWith("## ")) return { h: (heading = lines[0].slice(3)) };
      if (lines[0].startsWith("|")) {
        const [head, , ...rows] = lines.map(cells);
        return { table: { caption: heading, head, rows } };
      }
      if (lines[0].startsWith("- ")) return { list: lines.map((l) => l.slice(2)) };
      if (lines[0].startsWith("1. ")) return { steps: lines.map((l) => l.replace(/^\d+\. /, "")) };
      return { p: lines.join(" ") };
    });
  return { blocks, faqs };
}
