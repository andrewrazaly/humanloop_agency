import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RunSheet } from "@/components/site/run-sheet";
import { NextStep, PageIntro } from "@/components/site/sections";
import { getExample } from "@/lib/examples";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.metaTitle, description: s.metaDescription, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const example = getExample(s.exampleId);
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageIntro
        title={s.headline}
        actions={
          <>
            <Link href={`/contact?service=${s.slug}`} className="btn-sage">
              Book a call
            </Link>
            <Link href="/pricing" className="btn-line">
              See pricing
            </Link>
          </>
        }
      >
        <p>{s.intro}</p>
      </PageIntro>

      <section className="wrap pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-12">
          <div className="border-t border-white/20 py-9 lg:col-span-7 lg:pr-12">
            <h2 className="title-3">The agent</h2>
            <ul className="mt-6 text-lg leading-snug text-white/80">
              {s.agentJobs.map((j) => (
                <li key={j} className="border-t border-white/15 py-4">
                  {j}
                </li>
              ))}
            </ul>
          </div>
          <div className="-mx-4 bg-sage px-4 py-9 text-black sm:-mx-6 sm:px-6 lg:col-span-5 lg:mx-0 lg:px-10">
            <h2 className="title-3">You</h2>
            <ul className="mt-6 text-lg font-medium leading-snug">
              {s.yourJobs.map((j) => (
                <li key={j} className="border-t border-black/25 py-4">
                  {j}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-light bg-paper text-black">
        <div className="wrap grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="title-2">What&rsquo;s included</h2>
            <p className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-black/75">
              <span className="font-semibold text-black">Works with: </span>
              {s.worksWith}
            </p>
          </div>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {s.included.map((i) => (
              <div key={i.title} className="border-t-2 border-black pt-4">
                <dt className="title-3">{i.title}</dt>
                <dd className="mt-2 text-[1.0625rem] leading-relaxed text-black/75">{i.body}</dd>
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
          <Link href="/examples" className="link mt-5 inline-flex min-h-[2.75rem] items-center text-lg font-semibold">
            More examples
          </Link>
        </div>
        <RunSheet example={example} className="lg:col-span-8" />
      </section>

      <nav aria-label="Other services" className="wrap">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-white/20 py-8 text-lg">
          <span className="text-white/60">Also:</span>
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="link inline-flex min-h-[2.75rem] items-center">
              {o.name}
            </Link>
          ))}
        </div>
      </nav>

      <NextStep title="Tell us how you do it now." href={`/contact?service=${s.slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.metaTitle,
            description: s.metaDescription,
            url: `${site.url}/services/${s.slug}`,
            areaServed: "AU",
            provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
          }),
        }}
      />
    </>
  );
}
