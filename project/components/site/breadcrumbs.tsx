import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Crumb = { name: string; href: string };

/** Where this page sits, for people and for Google. The last item is the current page. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-base text-white/65">
      <ol className="flex flex-wrap items-center">
        {all.map((c, i) => (
          <li key={c.href} className={cn("items-center", i === all.length - 1 && c.name.length > 32 ? "hidden sm:flex" : "flex")}>
            {i > 0 && (
              <span aria-hidden className="px-2.5 text-white/45">
                /
              </span>
            )}
            {i === all.length - 1 ? (
              <span aria-current="page">{c.name}</span>
            ) : (
              <Link href={c.href} className="inline-flex min-h-[2.75rem] items-center hover:text-white">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: all.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              item: `${site.url}${c.href === "/" ? "" : c.href}`,
            })),
          }),
        }}
      />
    </nav>
  );
}
