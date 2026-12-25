import Link from "next/link";
import { breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { JsonLd } from "./json-ld";

type Crumb = { name: string; href: string };
const home: Crumb = { name: "Home", href: "/" };

/** Home > this page, for Google only. For top-level pages that don’t show a trail. Don’t use it with Breadcrumbs. */
export const PageCrumb = (page: Crumb) => <JsonLd data={breadcrumbSchema([home, page])} />;

/** Where this page sits, for people and for Google. The last item is the current page. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [home, ...trail];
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
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}
