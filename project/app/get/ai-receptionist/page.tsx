import type { Metadata } from "next";
import { AdForm } from "@/components/site/ad-form";
import { emailReady } from "@/lib/email-ready";
import { getPackages, getService } from "@/lib/services";
import { notIncluded } from "@/lib/services/levels";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/get/ai-receptionist";
const slug = "ai-voice-receptionist";

/** For ads only: kept out of Google, the sitemap, the menus and llms.txt, so it doesn't compete with the service page. */
export const metadata: Metadata = { ...pageMeta(path), robots: { index: false, follow: true } };

export default function GetAiReceptionist() {
  const service = getService(slug);
  if (!service) throw new Error(`No service called ${slug}`);
  const [demo, setup] = getPackages(slug);

  return (
    <section className="wrap grid gap-x-16 gap-y-10 pb-16 pt-24 sm:pt-32 lg:grid-cols-12 lg:pb-28 lg:pt-36">
      <div className="lg:col-span-7">
        <h1 className="title-1 max-w-[12ch]">Who gets your calls after hours?</h1>
        <p className="lede mt-6 max-w-xl text-white/75">
          An AI receptionist answers your phone, books the job and puts urgent callers through to a person. You keep your number.
        </p>
        <dl className="mt-10 hidden border-b border-white/20 lg:block">
          <Prices demo={demo} setup={setup} />
        </dl>
      </div>
      <div id="form" className="on-light relative bg-sage p-6 text-black sm:p-9 lg:col-span-5">
        {emailReady ? (
          <>
            <h2 className="title-3 mb-6">Tell us where to call.</h2>
            <AdForm service={service.formLabel} page={path} />
          </>
        ) : (
          <>
            <h2 className="title-3">Call or text us.</h2>
            <a href={site.phoneHref} className="btn-black mt-6 min-h-[3.5rem] w-full text-lg">
              Call {site.phone}
            </a>
            <a href={`sms:${site.phoneHref.slice(4)}`} className="btn-line mt-2.5 min-h-[3.5rem] w-full text-lg">
              Text us
            </a>
          </>
        )}
      </div>
      <dl className="border-b border-white/20 lg:hidden">
        <Prices demo={demo} setup={setup} />
      </dl>
      <p className="max-w-2xl leading-relaxed text-white/65 lg:col-span-7">{notIncluded}</p>
    </section>
  );
}

type Pkg = ReturnType<typeof getPackages>[number];

function Prices({ demo, setup }: { demo: Pkg; setup: Pkg }) {
  return (
    <>
      {[demo, setup].map((p) => (
        <div
          key={p.id}
          className="grid grid-cols-[7.5rem_1fr] items-baseline gap-x-5 border-t border-white/20 py-5 sm:grid-cols-[10rem_1fr]"
        >
          <dt className="font-display text-4xl font-semibold tabular-nums tracking-[-0.04em] sm:text-5xl">
            ${p.price.toLocaleString("en-AU")}
          </dt>
          <dd className="text-lg leading-snug text-white/80">{p.summary}</dd>
        </div>
      ))}
    </>
  );
}
