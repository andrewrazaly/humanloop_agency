import Link from "next/link";
import type { getPackages } from "@/lib/services";
import { levels, notIncluded } from "@/lib/services/levels";
import { cn } from "@/lib/utils";

type Pkg = ReturnType<typeof getPackages>[number];

const dollars = (n: number) => `$${n.toLocaleString("en-AU")}`;
const column = (i: number) =>
  cn("flex flex-col border-white/20 py-9 lg:border-t-0 lg:px-9", i > 0 && "border-t", i === 0 && "lg:pl-0", i === 2 && "lg:pr-0");
const grid = "grid border-y border-white/20 lg:grid-cols-3 lg:divide-x lg:divide-white/20";

function Price({ price }: { price: number }) {
  return (
    <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 lg:flex-col">
      <span className="font-display text-5xl font-semibold tabular-nums tracking-[-0.04em] xl:text-6xl">{dollars(price)}</span>
      <span className="leading-tight text-white/70">once, including GST</span>
    </p>
  );
}

/** What one service gets at each price. */
export function PackageTable({ slug, packages }: { slug: string; packages: Pkg[] }) {
  return (
    <>
      <div className={grid}>
        {packages.map((p, i) => (
          <div key={p.id} className={column(i)}>
            <h3 className="title-3">{p.name}</h3>
            <Price price={p.price} />
            <p className="mt-5 text-lg font-semibold leading-snug lg:min-h-[3.5rem]">{p.summary}</p>
            <ul className="mb-9 mt-5 text-[1.0625rem] leading-snug text-white/80">
              {p.items.map((f) => (
                <li key={f} className="border-t border-white/15 py-3">
                  {f}
                </li>
              ))}
            </ul>
            <Link href={`/contact?service=${slug}&level=${p.id}`} className={cn("mt-auto self-start", i === 1 ? "btn-sage" : "btn-line")}>
              {p.name}
              <span className="sr-only"> for {dollars(p.price)}</span>
            </Link>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-2xl leading-relaxed text-white/65">{notIncluded}</p>
    </>
  );
}

/** The three prices in general terms. */
export function LevelTable() {
  return (
    <>
      <div className={grid}>
        {levels.map((l, i) => (
          <div key={l.id} className={column(i)}>
            <h3 className="title-3">{l.name}</h3>
            <Price price={l.price} />
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-white/80">{l.about}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-2xl leading-relaxed text-white/65">{notIncluded}</p>
    </>
  );
}
