import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CostSum } from "@/components/site/cost-sum";
import { FirstScreen } from "@/components/site/first-screen";
import { Loop } from "@/components/site/loop";
import { LevelTable } from "@/components/site/packages";
import { RunDemo } from "@/components/site/run-demo";
import { ContactSection, Faq, ServiceLedger } from "@/components/site/sections";
import { industries } from "@/lib/industries";
import { process } from "@/lib/process";
import { services } from "@/lib/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <FirstScreen />

      <section id="demo" className="wrap scroll-mt-16 pb-24 pt-28 lg:pb-32 lg:pt-36">
        <h2 className="title-2 max-w-[16ch]">This one&rsquo;s waiting on you.</h2>
        <p className="lede mb-10 mt-5 max-w-2xl text-white/75">
          An agent has done the reading, the checking and the writing. It can&rsquo;t go any further until a person decides. Go on,
          you&rsquo;re the person.
        </p>
        <RunDemo />
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <div className="mb-12 max-w-3xl">
          <h2 className="title-2">What we build, and what stays yours.</h2>
          <p className="lede mt-5 text-white/75">
            We&rsquo;re a Brisbane agency. Each service has a part the agent does and a part we leave with your team, on purpose.
          </p>
        </div>
        <ServiceLedger
          slugs={["ai-voice-receptionist", "ai-ugc-video-ads", "workflow-automation", "web-design", "ai-search-ads", "ai-agents"]}
        />
        <Link href="/services" className="group mt-9 inline-flex min-h-[2.75rem] items-center gap-2 text-lg font-semibold">
          <span className="link">See all {services.length} services</span>
          <ArrowRight aria-hidden className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
        </Link>
      </section>

      <section className="on-light bg-sage text-black">
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-2 mb-12 max-w-[18ch] lg:mb-16">Do the sum on one job.</h2>
          <CostSum />
        </div>
      </section>

      <section className="wrap py-24 lg:py-32">
        <h2 className="title-2 max-w-[18ch]">Four steps, then round again.</h2>
        <Loop className="mx-auto mb-14 mt-12 w-full max-w-5xl lg:mb-20 lg:mt-16" />
        <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.title}>
              <h3 className="title-3">
                {i + 1}. {p.title}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/75">{p.short}</p>
            </li>
          ))}
        </ol>
        <Link href="/how-it-works" className="link mt-10 inline-flex min-h-[2.75rem] items-center text-lg font-semibold">
          How each step works
        </Link>
      </section>

      <section className="on-light bg-paper text-black">
        <div className="wrap py-24 lg:py-32">
          <h2 className="title-2 max-w-[20ch]">If any of this is sitting in your queue, start there.</h2>
          <div className="mt-14 grid gap-x-16 gap-y-16 lg:grid-cols-2">
            {industries.map((ind) => (
              <div key={ind.slug}>
                <h3 className="title-3">{ind.name}</h3>
                <ul className="mt-6 border-b border-black/20">
                  {ind.queue.map((q) => (
                    <li key={q} className="border-t border-black/20 py-4 text-lg leading-snug">
                      {q}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group mt-6 inline-flex min-h-[2.75rem] items-center gap-2 text-lg font-semibold"
                >
                  <span className="link">Automation for {ind.name.toLowerCase()}</span>
                  <ArrowRight aria-hidden className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-8 pt-24 lg:grid-cols-12 lg:pt-32">
        <h2 className="title-2 lg:col-span-6">Which AI makes the most money?</h2>
        <div className="lg:col-span-6">
          <p className="lede text-white/75">
            People have handed AI models real cash and pretend vending machines to find out. We keep track of the results, including the one
            that broke the test, and we&rsquo;re planning our own on ordinary business jobs.
          </p>
          <Link href="/research" className="group mt-5 inline-flex min-h-[2.75rem] items-center gap-2 text-lg font-semibold">
            <span className="link">See the results so far</span>
            <ArrowRight aria-hidden className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section id="pricing" className="wrap scroll-mt-16 pt-24 lg:pt-32">
        <h2 className="title-2">Pricing you can read.</h2>
        <p className="lede mb-9 mt-5 max-w-xl text-white/75">
          Every service comes in three sizes. You pay once, in Australian dollars, and you know what you’re getting before we start.
        </p>
        <LevelTable />
        <Link href="/pricing" className="link mt-9 inline-flex min-h-[2.75rem] items-center text-lg font-semibold">
          What each service gets at each price
        </Link>
      </section>

      <Faq />
      <ContactSection />
    </>
  );
}
