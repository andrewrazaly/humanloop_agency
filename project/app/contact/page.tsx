import { PageCrumb } from "@/components/site/breadcrumbs";
import { ContactSection } from "@/components/site/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/contact");

export default function ContactPage() {
  return (
    <>
      <PageCrumb name="Contact" href="/contact" />
      <ContactSection heading="h1" title="Book a call." className="min-h-screen pt-16 sm:pt-20" />
    </>
  );
}
