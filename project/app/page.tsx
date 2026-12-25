import type { Metadata } from "next";
import Link from "next/link";
import { Deck, type SlideDef } from "@/components/home/deck";
import { PriceSlide } from "@/components/home/price-slide";
import { AdminSlide, AdsSlide, DemoSlide, ModelsSlide, PhoneSlide, SplitSlide, VideoSlide } from "@/components/home/slides";
import { SumSlide } from "@/components/home/year-sum";
import { FirstScreen } from "@/components/site/first-screen";
import { ContactSection, Faq } from "@/components/site/sections";
import { services } from "@/lib/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const slides: SlideDef[] = [
  { id: "demo", tab: "Try it", tone: "ink", node: <DemoSlide /> },
  { id: "phones", tab: "Phones", tone: "paper", node: <PhoneSlide /> },
  { id: "videos", tab: "Videos", tone: "ink", node: <VideoSlide /> },
  { id: "ads", tab: "Ads", tone: "paper", node: <AdsSlide /> },
  { id: "admin", tab: "Admin", tone: "ink", node: <AdminSlide /> },
  { id: "sum", tab: "The sum", tone: "sage", node: <SumSlide /> },
  { id: "handover", tab: "Handover", tone: "ink", node: <SplitSlide /> },
  { id: "models", tab: "Research", tone: "paper", node: <ModelsSlide /> },
  { id: "pricing", tab: "Prices", tone: "ink", node: <PriceSlide /> },
];

export default function Home() {
  return (
    <>
      <FirstScreen />
      <Deck slides={slides} />

      <section className="wrap pt-28 lg:pt-40">
        <h2 className="title-2">{services.length} jobs we take on</h2>
        <ul className="mt-8 flex flex-wrap gap-x-[0.7em] gap-y-1 font-display text-[clamp(1.375rem,2.9vw,2.5rem)] font-semibold leading-[1.3] tracking-[-0.02em] lg:mt-12">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="inline-block py-1 text-white/70 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:text-white hover:underline"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq />
      <ContactSection />
    </>
  );
}
