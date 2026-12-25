import type { Metadata } from "next";
import { NextStep, PageIntro, ServiceLedger } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "AI automation services",
  description: "Search ads, SEO content, lead management, custom AI agents and app development. See what the agent does and what your team signs off.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Five services. One rule.">
        <p>The agent does the work and a person signs it off. Pick the job that&rsquo;s taking up the most time.</p>
      </PageIntro>
      <div className="wrap pb-24 lg:pb-32">
        <h2 className="sr-only">Our services</h2>
        <ServiceLedger />
      </div>
      <NextStep title="Not sure which one it is? Describe the job." />
    </>
  );
}
