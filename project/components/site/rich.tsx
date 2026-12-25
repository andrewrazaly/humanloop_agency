import Link from "next/link";

/** Plain text with links written as [words](/address). Keeps the copy files free of code. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        return (
          <Link key={i} href={m[2]} className="link">
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}
