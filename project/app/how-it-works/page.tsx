import { PageCrumb } from "@/components/site/breadcrumbs";
import { Loop } from "@/components/site/loop";
import { NextStep, PageIntro } from "@/components/site/sections";
import { control, process } from "@/lib/process";
import { getSeo, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/how-it-works");

export default function HowItWorksPage() {
  return (
    <>
      <PageCrumb name="How it works" href="/how-it-works" />
      <PageIntro title="We automate the job. You keep the say." keyline={getSeo("/how-it-works").keyline}>
        <p>One job at a time, in four steps. You approve everything at the start and hand over more only when you&rsquo;re ready.</p>
      </PageIntro>
      <div className="wrap">
        <Loop className="mx-auto w-full max-w-5xl" />
      </div>

      <ol className="wrap py-20 lg:py-28">
        {process.map((p, i) => (
          <li key={p.title} className="grid gap-x-12 gap-y-6 border-t border-white/20 py-10 lg:grid-cols-12 lg:py-14">
            <h2 className="title-2 lg:col-span-4">
              {i + 1}. {p.title}
            </h2>
            <p className="lede text-white/80 lg:col-span-5">{p.long}</p>
            <dl className="space-y-5 text-[1.0625rem] leading-snug lg:col-span-3">
              <div>
                <dt className="text-white/60">We need from you</dt>
                <dd className="mt-1 text-sage">{p.you}</dd>
              </div>
              <div>
                <dt className="text-white/60">You get</dt>
                <dd className="mt-1">{p.get}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>

      <section className="on-light bg-paper text-black">
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-2 max-w-[20ch]">Three settings for every step</h2>
          <p className="lede mt-5 max-w-2xl text-black/75">
            You choose one for each step of the job, not for the whole thing. Change it any day you like.
          </p>
          {/* Subgrid keeps the sage row level when the text above it wraps. */}
          <div className="mt-12 grid gap-y-10 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-0">
            {control.map((c) => (
              <div key={c.level} className="border-t-2 border-black pt-5 lg:row-span-4 lg:grid lg:[grid-template-rows:subgrid]">
                <h3 className="title-3">{c.level}</h3>
                <dl className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed lg:row-span-3 lg:grid lg:[grid-template-rows:subgrid]">
                  <div>
                    <dt className="font-semibold">The agent</dt>
                    <dd className="text-black/75">{c.agent}</dd>
                  </div>
                  <div className="-mx-4 bg-sage px-4 py-3 lg:-mx-5 lg:px-5">
                    <dt className="font-semibold">You</dt>
                    <dd>{c.you}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Good for</dt>
                    <dd className="text-black/75">{c.good}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-8 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="title-2 lg:col-span-5">When it gets something wrong</h2>
        <div className="lede space-y-5 text-white/80 lg:col-span-7">
          <p>It will, sometimes. That&rsquo;s why a person sees the work before your customer does.</p>
          <p>
            When you reject a draft, we ask why and write the answer down as a rule. If a step you&rsquo;d let run alone starts slipping, it
            goes back to asking first.
          </p>
          <p>
            Every run keeps a log: what the agent read, what it wrote, who approved it and when. If you ever need to explain a decision, the
            record is there.
          </p>
        </div>
      </section>

      <NextStep title="Pick a job. We’ll map it with you." />
    </>
  );
}
