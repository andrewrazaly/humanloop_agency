import Link from "next/link";
import { PageCrumb } from "@/components/site/breadcrumbs";
import { NextStep, PageIntro } from "@/components/site/sections";
import { author, site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/about");

const beliefs = [
  {
    title: "A person decides",
    body: "Agents are fast and tireless. They’re also sometimes confidently wrong. Somebody who knows the business should see the work before a customer does.",
  },
  { title: "Start small", body: "One annoying weekly job, done properly, teaches you more about AI than a strategy deck." },
  { title: "Show the working", body: "If you can’t see what an agent did and why, you can’t trust it. Every run leaves a log." },
  { title: "Say no sometimes", body: "Some jobs cost less than automating them would. When that’s true, we’ll tell you." },
];

export default function AboutPage() {
  return (
    <>
      <PageCrumb name="About" href="/about" />
      <PageIntro title="There’s a person in the loop. On purpose.">
        <p>
          Humanloop is an AI and automation agency in Brisbane. We build agents that do the repetitive part of a job, then stop and ask
          before anything important happens.
        </p>
      </PageIntro>

      <section className="wrap">
        <div className="grid gap-x-16 gap-y-8 border-t border-white/20 py-16 lg:grid-cols-12 lg:py-24">
          <h2 className="title-2 lg:col-span-5">Why the name</h2>
          <div className="lede space-y-5 text-white/80 lg:col-span-7">
            <p>
              &ldquo;Human in the loop&rdquo; is an engineering term. It means a system that can&rsquo;t finish without a person&rsquo;s
              judgement. Most software is sold on taking the person out. We think the good version keeps them in and gives them less to do.
            </p>
            <p>That idea decides how we build, what we charge for and which jobs we turn down.</p>
          </div>
        </div>
      </section>

      <section className="on-light bg-paper text-black">
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-2">What we hold to</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {beliefs.map((b) => (
              <div key={b.title} className="border-t-2 border-black pt-5">
                <dt className="title-3">{b.title}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-black/75">{b.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-8 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="title-2 lg:col-span-5">Who you&rsquo;ll deal with</h2>
        <div className="lede space-y-5 text-white/80 lg:col-span-7">
          <p>
            <Link href={author.href} className="link font-semibold text-white">
              {author.name}
            </Link>{" "}
            founded Humanloop and leads it from Brisbane.
          </p>
          <p>
            {site.legalName}, ABN{" "}
            <a href={site.abnHref} target="_blank" rel="noopener noreferrer" className="link">
              {site.abn}
            </a>
            . {site.address.street}, {site.address.city}. We&rsquo;re independent, and not affiliated with humanloop.com.
          </p>
        </div>
      </section>

      <NextStep title="Ask us the awkward questions." />
    </>
  );
}
