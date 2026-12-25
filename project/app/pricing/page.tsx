import type { Metadata } from "next";
import { PricingTable } from "@/components/site/pricing-table";
import { Faq, NextStep, PageIntro } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Three automation plans from $99 a month in Australian dollars, with custom builds quoted up front.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageIntro title="Pricing you can read.">
        <p>Three plans, in Australian dollars. The plans cover automation, SEO content and email. Video, websites, apps, ads, voice and custom agents are quoted up front, once we&rsquo;ve mapped the job.</p>
      </PageIntro>
      <div className="wrap">
        <h2 className="sr-only">Plans</h2>
        <PricingTable />
      </div>
      <Faq />
      <NextStep title="Not sure which plan? Tell us the job and we’ll say." />
    </>
  );
}
