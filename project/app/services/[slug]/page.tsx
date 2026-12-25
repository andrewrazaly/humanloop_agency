import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { RunSheet } from "@/components/site/run-sheet";
import { PackageTable } from "@/components/site/packages";
import { FaqList, NextStep, PageIntro } from "@/components/site/sections";
import { getPackages, getService, pickServices, services } from "@/lib/services";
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
  const packages = getPackages(s.slug);
  const related = pickServices(s.related);

  return (
    <>
      <PageIntro
        title={s.headline}
        above={
          <Breadcrumbs
            trail={[
              { name: "Services", href: "/services" },
              { name: s.name, href: `/services/${s.slug}` },
            ]}
          />
        }
        actions={
          <>
            <Link href={`/contact?service=${s.slug}`} className="btn-sage">
              Book a call
            </Link>
            <a href="#pricing" className="btn-line">
              From $249
            </a>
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
            <h2 className="title-2">How we do it</h2>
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

      <section id="example" className="wrap grid scroll-mt-16 gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <h2 className="title-2 lg:text-4xl xl:text-[2.75rem]">{s.run.title}</h2>
          <p className="lede mt-5 text-white/75">{s.run.summary}</p>
          <p className="mt-4 text-base text-white/60">An example with made-up details, not a client result.</p>
          <Link href="/examples" className="link mt-5 inline-flex min-h-[2.75rem] items-center text-lg font-semibold">
            More examples
          </Link>
        </div>
        <RunSheet example={s.run} className="lg:col-span-8" />
      </section>

      <section id="pricing" className="wrap scroll-mt-20 pb-20 lg:pb-28">
        <h2 className="title-2 mb-10 max-w-[18ch] lg:mb-12">Three ways to start</h2>
        <PackageTable slug={s.slug} packages={packages} />
      </section>

      {s.rules && (
        <section className="wrap grid gap-x-16 gap-y-8 border-white/20 pb-20 lg:grid-cols-12 lg:pb-28">
          <h2 className="title-2 lg:col-span-4 lg:text-4xl xl:text-[2.75rem]">{s.rules.title}</h2>
          <div className="lg:col-span-8">
            <ul className="border-b border-white/20 text-lg leading-relaxed text-white/85">
              {s.rules.points.map((p) => (
                <li key={p} className="border-t border-white/20 py-4">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-white/65">
              General information, not legal advice. Source:{" "}
              {s.rules.sources.map((x, i) => (
                <span key={x.href}>
                  {i > 0 && "; "}
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                    {x.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </section>
      )}

      <FaqList items={s.faqs} title="Questions people ask" />

      <nav aria-label="Related services" className="wrap pb-20 lg:pb-28">
        <h2 className="title-3 mb-6">Often done together</h2>
        <ul className="grid border-b border-white/20 lg:grid-cols-3 lg:gap-x-10 lg:border-b-0">
          {related.map((r) => (
            <li key={r.slug} className="border-t border-white/20">
              <Link href={`/services/${r.slug}`} className="group block py-5">
                <span className="block font-display text-xl font-semibold tracking-tight decoration-1 underline-offset-4 group-hover:underline">
                  {r.name}
                </span>
                <span className="mt-1 block text-white/70">{r.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/services" className="link mt-6 inline-flex min-h-[2.75rem] items-center text-lg font-semibold">
          All {services.length} services
        </Link>
      </nav>

      <NextStep title="Tell us how you do it now." href={`/contact?service=${s.slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            description: s.metaDescription,
            url: `${site.url}/services/${s.slug}`,
            areaServed: "AU",
            offers: packages.map((p) => ({
              "@type": "Offer",
              name: p.name,
              description: p.summary,
              priceSpecification: { "@type": "PriceSpecification", price: p.price, priceCurrency: "AUD", valueAddedTaxIncluded: true },
            })),
            provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
          }),
        }}
      />
    </>
  );
}
