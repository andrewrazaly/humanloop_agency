import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NextStep, PageIntro } from "@/components/site/sections";
import { industries } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "AI automation for Australian law firms and online stores, with a person approving the work.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageIntro title="Where we start.">
        <p>We focus on two kinds of business because we know what lands in their inbox. If yours is different, the method is the same: one job, mapped properly.</p>
      </PageIntro>
      <ul className="wrap pb-24 lg:pb-32">
        {industries.map((i) => (
          <li key={i.slug} className="border-t border-white/20 last:border-b">
            <Link href={`/industries/${i.slug}`} className="group grid gap-x-10 gap-y-4 py-10 lg:grid-cols-12 lg:py-14">
              <h2 className="title-2 lg:col-span-5">{i.name}</h2>
              <p className="lede text-white/75 lg:col-span-6">{i.intro}</p>
              <ArrowRight aria-hidden className="h-8 w-8 text-white/50 transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-white lg:justify-self-end" />
            </Link>
          </li>
        ))}
      </ul>
      <NextStep title="Something else? Tell us what piles up." />
    </>
  );
}
