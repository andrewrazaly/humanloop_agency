import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { PackageTable } from "@/components/site/packages";
import { Rich } from "@/components/site/rich";
import { RunSheet } from "@/components/site/run-sheet";
import { FaqList, NextStep, PageIntro } from "@/components/site/sections";
import { getExample } from "@/lib/examples";
import { getIndustry, industries } from "@/lib/industries";
import { serviceSchema } from "@/lib/schema";
import { getSeo, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return pageMeta(`/industries/${i.slug}`);
}

export default async function IndustryPage({ params }: Props) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const example = getExample(ind.exampleId);
  const path = `/industries/${ind.slug}`;
  const seo = getSeo(path);

  return (
    <>
      <PageIntro
        title={ind.headline}
        keyline={seo.keyline}
        above={
          <Breadcrumbs
            trail={[
              { name: "Industries", href: "/industries" },
              { name: ind.name, href: path },
            ]}
          />
        }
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

      <section className="wrap grid gap-x-16 gap-y-10 pb-20 lg:grid-cols-12 lg:pb-28">
        <h2 className="title-2 lg:col-span-4 lg:text-4xl xl:text-[2.75rem]">How the first job goes</h2>
        <dl className="border-b border-white/20 lg:col-span-8">
          {ind.first.map((p) => (
            <div key={p.title} className="grid gap-x-8 gap-y-1.5 border-t border-white/20 py-6 sm:grid-cols-[13rem_1fr]">
              <dt className="title-3">{p.title}</dt>
              <dd className="text-lg leading-relaxed text-white/80">
                <Rich text={p.body} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="pricing" className="wrap scroll-mt-20">
        <h2 className="title-2 max-w-[18ch]">{ind.priced.title}</h2>
        <p className="lede mb-10 mt-5 max-w-2xl text-white/75 lg:mb-12">
          The other jobs cost the same, with their own list of what you get. See <Rich text="[all prices](/pricing)" />.
        </p>
        <PackageTable slug={ind.priced.service} packages={getPackages(ind.priced.service)} />
      </section>

      <FaqList items={ind.faqs} title={`Questions ${ind.name.toLowerCase()} ask`} />

      <nav aria-label="Related pages" className="wrap pb-20 lg:pb-28">
        <ul className="space-y-2.5 border-t border-white/20 pt-8 text-lg text-white/80">
          {ind.more.map((m) => (
            <li key={m}>
              <Rich text={m} />
            </li>
          ))}
        </ul>
      </nav>

      <NextStep title="Which of the four would you miss least?" />
      <JsonLd data={serviceSchema({ path, name: seo.keyline ?? ind.name, description: seo.description, audience: ind.name })} />
    </>
  );
}
