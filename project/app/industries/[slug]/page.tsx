import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RunSheet } from "@/components/site/run-sheet";
import { NextStep, PageIntro } from "@/components/site/sections";
import { getExample } from "@/lib/examples";
import { getIndustry, industries } from "@/lib/industries";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return { title: i.metaTitle, description: i.metaDescription, alternates: { canonical: `/industries/${i.slug}` } };
}

export default async function IndustryPage({ params }: Props) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const example = getExample(ind.exampleId);

  return (
    <>
      <PageIntro
        title={ind.headline}
        actions={
          <Link href="/contact" className="btn-sage">
            Book a call
          </Link>
        }
      >
        <p>{ind.intro}</p>
      </PageIntro>

      <section className="wrap pb-24 lg:pb-32">
        <h2 className="title-2 mb-10 max-w-[18ch]">Four jobs to hand over first</h2>
        <ul className="border-b border-white/20">
          {ind.jobs.map((j) => (
            <li key={j.title} className="border-t border-white/20 lg:grid lg:grid-cols-12">
              <h3 className="title-3 pb-3 pt-7 lg:col-span-4 lg:py-8 lg:pr-8">
                <Link href={`/services/${j.service}`} className="decoration-1 underline-offset-4 hover:underline">
                  {j.title}
                </Link>
              </h3>
              <p className="pb-6 text-[1.0625rem] leading-relaxed text-white/75 lg:col-span-4 lg:py-8 lg:pr-10">
                <span className="font-semibold text-white">The agent: </span>
                {j.agent}
              </p>
              <p className="-mx-4 bg-sage px-4 py-5 text-[1.0625rem] font-medium leading-relaxed text-black sm:-mx-6 sm:px-6 lg:col-span-4 lg:mx-0 lg:-mt-px lg:px-8 lg:py-8">
                <span className="font-semibold">You: </span>
                {j.you}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-light bg-paper text-black">
        <div className="wrap grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
          <h2 className="title-2 lg:col-span-4">What we&rsquo;re careful about</h2>
          <dl className="lg:col-span-8">
            {ind.care.map((c) => (
              <div key={c.title} className="grid gap-x-8 gap-y-1 border-t-2 border-black py-6 sm:grid-cols-[14rem_1fr]">
                <dt className="title-3">{c.title}</dt>
                <dd className="text-lg leading-relaxed text-black/75">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <h2 className="title-2 lg:text-4xl xl:text-[2.75rem]">{example.title}</h2>
          <p className="lede mt-5 text-white/75">{example.summary}</p>
          <p className="mt-4 text-base text-white/60">An example with made-up details, not a client result.</p>
        </div>
        <RunSheet example={example} className="lg:col-span-8" />
      </section>

      <NextStep title="Which of the four would you miss least?" />
    </>
  );
}
