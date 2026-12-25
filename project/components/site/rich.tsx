import Link from "next/link";
import { linksAreLive } from "@/lib/posts";

/**
 * Plain text with links written as [words](/address), plus **bold** and *italics*.
 * A link to an article that isn’t out yet shows as ordinary words until it is.
 */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        if (!m) return part;
        if (!linksAreLive(part)) return m[1];
        return (
          <Link key={i} href={m[2]} className="link">
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}
