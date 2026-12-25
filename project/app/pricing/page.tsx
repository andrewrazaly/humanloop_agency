import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { LevelTable } from "@/components/site/packages";
import { PricingTable } from "@/components/site/pricing-table";
import { Faq, NextStep, PageIntro } from "@/components/site/sections";
import { getPackages, serviceGroups } from "@/lib/services";

export const metadata: Metadata = {
  title: "Pricing: $249, $1,999 or $10,000",
  description:
    "Every AI service comes in three one-off sizes: $249 to try it, $1,999 to set it up and $10,000 to build it out. See what each one gets.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageIntro title="Pricing you can read.">
        <p>Every service comes in three sizes. You pay once, and you know what you&rsquo;re getting before we start.</p>
      </PageIntro>

      <section className="wrap pb-24 lg:pb-32">
        <h2 className="sr-only">The three prices</h2>
        <LevelTable />
      </section>

      <section className="on-light bg-paper text-black">
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-2 mb-10 max-w-[18ch]">What each service gets</h2>
          <div className="border-b-2 border-black">
            {serviceGroups.map((g, i) => (
              <details key={g.id} open={i === 0} className="group border-t-2 border-black">
                <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="title-3">{g.name}</h3>
                  <ChevronDown aria-hidden className="h-6 w-6 shrink-0 transition-transform duration-150 group-open:rotate-180" />
                </summary>
                <ul className="pb-6">
                  {g.services.map((s) => (
                    <li key={s.slug} className="grid gap-x-8 gap-y-3 border-t border-black/20 py-6 lg:grid-cols-12">
                      <Link
                        href={`/services/${s.slug}#pricing`}
                        className="self-start text-lg font-semibold underline decoration-1 underline-offset-4 lg:col-span-3"
                      >
                        {s.name}
                      </Link>
                      {getPackages(s.slug).map((p) => (
                        <p key={p.id} className="grid grid-cols-[5rem_1fr] gap-x-3 leading-relaxed lg:col-span-3 lg:block">
                          <span className="font-semibold tabular-nums lg:block">${p.price.toLocaleString("en-AU")}</span>
                          <span className="text-black/75">{p.summary}</span>
                        </p>
                      ))}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="monthly" className="wrap scroll-mt-20 pt-24 lg:pt-32">
        <h2 className="title-2 max-w-[18ch]">Monthly plans</h2>
        <p className="lede mb-9 mt-5 max-w-xl text-white/75">
          For automation, SEO content and email that keep running after they&rsquo;re set up.
        </p>
        <PricingTable />
      </section>

      <Faq />
      <NextStep title="Not sure which size? Tell us the job and we’ll say." />
    </>
  );
}
