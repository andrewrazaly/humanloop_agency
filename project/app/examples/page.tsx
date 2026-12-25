import Link from "next/link";
import { PageCrumb } from "@/components/site/breadcrumbs";
import { RunSheet } from "@/components/site/run-sheet";
import { NextStep, PageIntro } from "@/components/site/sections";
import { examples } from "@/lib/examples";
import { getService } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/examples");

export default function ExamplesPage() {
  return (
    <>
      <PageCrumb name="Examples" href="/examples" />
      <PageIntro title="Five jobs, step by step.">
        <p>The black lines are the agent. The sage lines are a person deciding.</p>
        <p className="mt-4">
          These show how we set things up. The names, times and figures are made up, and they aren&rsquo;t client results.
        </p>
      </PageIntro>
      <div className="wrap space-y-24 pb-24 lg:space-y-32 lg:pb-32">
        {examples.map((e) => {
          const service = getService(e.service)!;
          return (
            <section key={e.id} id={e.id} className="grid scroll-mt-28 gap-x-16 gap-y-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="title-3 lg:text-[2.25rem]">{e.title}</h2>
                <p className="lede mt-4 text-white/75">{e.summary}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="link mt-4 inline-flex min-h-[2.75rem] items-center text-lg font-semibold"
                >
                  {service.name}
                </Link>
              </div>
              <RunSheet example={e} className="lg:col-span-8" />
            </section>
          );
        })}
      </div>
      <NextStep title="What would yours look like?" />
    </>
  );
}
