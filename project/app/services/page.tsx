import type { Metadata } from "next";
import { NextStep, PageIntro, ServiceIndex } from "@/components/site/sections";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "AI agency services",
  description:
    "Every AI service we offer, from UGC video ads and web design to voice receptionists, invoice collection and custom agents. A person signs off the work.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title={`${services.length} services. One rule.`}>
        <p>The agent does the work and a person signs it off. Pick the job that&rsquo;s taking up the most time.</p>
      </PageIntro>
      <div className="wrap pb-24 lg:pb-32">
        <ServiceIndex />
      </div>
      <NextStep title="Not sure which one it is? Describe the job." />
    </>
  );
}
