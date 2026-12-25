import type { Metadata } from "next";
import { ContactSection } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a call with Humanloop in Brisbane. Tell us about one job you’d like off your plate.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactSection heading="h1" title="Book a call." className="min-h-screen pt-16 sm:pt-20" />;
}
