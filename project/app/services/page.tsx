import { PageCrumb } from "@/components/site/breadcrumbs";
import { NextStep, PageIntro, ServiceIndex } from "@/components/site/sections";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/services");

export default function ServicesPage() {
  return (
    <>
      <PageCrumb name="Services" href="/services" />
      <PageIntro title={`${services.length} AI services. One rule.`}>
        <p>The agent does the work and a person signs it off. Pick the job that&rsquo;s taking up the most time.</p>
      </PageIntro>
      <div className="wrap pb-24 lg:pb-32">
        <ServiceIndex />
      </div>
      <NextStep title="Not sure which one it is? Describe the job." />
    </>
  );
}
