import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FaqList, NextStep, PageIntro } from "@/components/site/sections";
import { ourTests, proofs, studies, type Study } from "@/lib/research";

export const metadata: Metadata = {
  title: "Which AI model makes the most money?",
  description:
    "What happened when AI models were given money and a goal: published results, what they prove, and the tests Humanloop plans to run.",
  alternates: { canonical: "/research" },
};

const faqs = [
  {
    q: "So which AI makes the most money?",
    a: "Among the published tests here, Google’s Gemini 4 Neon had the best valid score at running a simulated vending machine, and Qwen 3 Max won the first real-money trading contest. Neither tells you which is best at your job. The order changes every few months.",
  },
  {
    q: "Can I use this to invest?",
    a: "Please don’t. This is a record of other people’s experiments, not financial advice. Most of the models in the trading contest lost money, fast.",
  },
  {
    q: "Which AI should my business use?",
    a: "The one that does best on 50 or so real examples of your own work, for a price that makes sense. That test takes a few days and beats any leaderboard.",
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageIntro title="Which AI makes the most money?" above={<Breadcrumbs trail={[{ name: "Research", href: "/research" }]} />}>
        <p>
          It depends on the test, and the winner keeps changing. Here&rsquo;s what&rsquo;s been published so far, what it&rsquo;s worth, and
          what we plan to test ourselves.
        </p>
      </PageIntro>

      <section className="wrap pb-20 lg:pb-28">
        <h2 className="title-2 max-w-[18ch]">What’s been shown to work</h2>
        <p className="lede mt-5 max-w-2xl text-white/75">
          Four independent studies behind the numbers on our homepage. None of them is about our clients. We’ve put the limits next to each
          one.
        </p>
        <ul className="mt-12 border-b border-white/20">
          {Object.values(proofs).map((p) => (
            <li key={p.id} id={p.id} className="grid scroll-mt-28 gap-x-12 gap-y-5 border-t border-white/20 py-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-display text-7xl font-semibold leading-none tracking-[-0.05em] lg:text-8xl">{p.number}</p>
                <h3 className="mt-3 max-w-xs text-lg font-semibold leading-snug">{p.claim}</h3>
              </div>
              <div className="space-y-2 text-lg leading-relaxed lg:col-span-4">
                <p>{p.how}</p>
                <p>
                  <a href={p.source.href} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                    {p.source.label}
                  </a>
                </p>
              </div>
              <p className="text-lg leading-relaxed text-white/75 lg:col-span-4">
                <span className="font-semibold text-white">The limits.</span> {p.limits}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-light bg-paper text-black">
        <div className="wrap space-y-24 py-20 lg:space-y-32 lg:py-28">
          {studies.map((s) => (
            <StudyBlock key={s.id} study={s} />
          ))}
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="title-2 lg:col-span-5">What nobody has measured yet</h2>
        <div className="lede space-y-5 text-white/75 lg:col-span-7">
          <p>
            Trading and vending machines make good stories. They don&rsquo;t say much about a plumber in Chermside or a shop selling
            candles.
          </p>
          <p>
            The question we care about is duller and more useful. Give each model the same everyday job, count every cost, and see which one
            leaves a business with more money at the end.
          </p>
        </div>
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <h2 className="title-2 max-w-[18ch]">What we plan to test</h2>
        <p className="lede mt-5 max-w-2xl text-white/75">
          None of these has started. When one does, its status changes here, and we publish the result whether it&rsquo;s flattering or not.
        </p>
        <ul className="mt-12 border-b border-white/20">
          {ourTests.map((t) => (
            <li key={t.title} className="grid gap-x-12 gap-y-3 border-t border-white/20 py-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="title-3">{t.title}</h3>
                <p className="mt-2 text-white/60">{t.status}</p>
              </div>
              <p className="text-lg leading-relaxed lg:col-span-4">{t.question}</p>
              <p className="text-lg leading-relaxed text-white/75 lg:col-span-4">{t.measure}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-1 text-lg font-semibold">
          <Link href="/blog/project-buffet-ai-agents-autonomous-trading" className="link inline-flex min-h-[2.75rem] items-center">
            How we&rsquo;d run Project Buffet
          </Link>
          <Link href="/services/managed-ai" className="link inline-flex min-h-[2.75rem] items-center">
            Compare models on your own work
          </Link>
        </div>
      </section>

      <FaqList items={faqs} title="Before you ask" />
      <NextStep title="Want to know which one is best at your job?" />
    </>
  );
}

/** One bar per model, measured against the money it started with. */
function StudyBlock({ study: s }: { study: Study }) {
  const max = Math.max(...s.rows.map((r) => r.end));
  const pct = (n: number) => `${(n / max) * 100}%`;
  return (
    <section id={s.id} className="grid scroll-mt-28 gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="title-2 lg:text-4xl xl:text-[2.75rem]">{s.title}</h2>
        <p className="mt-5 font-semibold">{s.who}</p>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-black/75">{s.what}</p>
      </div>
      <div className="lg:col-span-8">
        <table className="w-full border-b-2 border-black text-left">
          <caption className="pb-4 text-left text-base text-black/75">
            Money at the end, in US dollars. The thin line marks the ${s.start.toLocaleString("en-AU")} each one started with.
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Money at the end</th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map((r) => (
              <tr
                key={r.model}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-t border-black/20 py-3 sm:grid-cols-[11rem_1fr] sm:py-0"
              >
                <th scope="row" className="font-semibold">
                  {r.model}
                </th>
                <td className="contents sm:flex sm:items-center sm:gap-4">
                  <span aria-hidden className="relative order-last col-span-2 mt-2 h-5 w-full sm:order-none sm:mt-0 sm:h-14 sm:flex-1">
                    <span className="absolute left-0 top-1/2 h-4 -translate-y-1/2 rounded-r bg-black" style={{ width: pct(r.end) }} />
                    <span className="absolute inset-y-0 w-0.5 bg-black ring-2 ring-paper" style={{ left: pct(s.start) }} />
                  </span>
                  <span className="text-right tabular-nums sm:w-20">${r.end.toLocaleString("en-AU")}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 max-w-2xl space-y-3 text-[1.0625rem] leading-relaxed text-black/75">
          {s.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
        <p className="mt-6 text-base text-black/75">
          Sources, as at December 2026:{" "}
          {s.sources.map((x, i) => (
            <span key={x.href}>
              {i > 0 && ", "}
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-black underline underline-offset-4">
                {x.label}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
