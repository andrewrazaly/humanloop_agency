import { Deck, type SlideDef } from "@/components/home/deck";
import { FileBoxes } from "@/components/home/file-boxes";
import { FirstYes } from "@/components/home/first-yes";
import { PriceSlide } from "@/components/home/price-slide";
import { AdminSlide, AdsSlide, ModelsSlide, PhoneSlide, SplitSlide, VideoSlide } from "@/components/home/slides";
import { SumSlide } from "@/components/home/year-sum";
import { Faq } from "@/components/site/faq";
import { FirstScreen } from "@/components/site/first-screen";
import { JsonLd } from "@/components/site/json-ld";
import { ContactSection } from "@/components/site/sections";
import { faqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/");

const slides: SlideDef[] = [
  { id: "demo", tab: "Try it", nav: "Examples", tone: "ink", node: <FirstYes /> },
  { id: "phones", tab: "Phones", nav: "Services", tone: "paper", node: <PhoneSlide /> },
  { id: "videos", tab: "Videos", nav: "Services", tone: "ink", node: <VideoSlide /> },
  { id: "ads", tab: "Ads", nav: "Services", tone: "paper", node: <AdsSlide /> },
  { id: "admin", tab: "Admin", nav: "Services", tone: "ink", node: <AdminSlide /> },
  { id: "sum", tab: "The sum", nav: "Pricing", tone: "sage", node: <SumSlide /> },
  { id: "handover", tab: "Handover", nav: "How it works", tone: "ink", node: <SplitSlide /> },
  { id: "models", tab: "Research", nav: "Research", tone: "paper", node: <ModelsSlide /> },
  { id: "pricing", tab: "Prices", nav: "Pricing", tone: "ink", node: <PriceSlide /> },
];

export default function Home() {
  return (
    <>
      <div data-first>
        <FirstScreen />
      </div>
      <Deck slides={slides} />

      <FileBoxes />

      <Faq />
      <ContactSection />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
