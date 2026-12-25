"use client";

import { useState } from "react";
import { LinkIcon } from "lucide-react";
import { SparklesPreview } from "@/app/components/code.demo";
import { Banner } from "@/components/ui/banner";
import { HeroPill } from "@/components/ui/hero-pill";

/** The hero with its banner and pills, unchanged from the live site. */
export function FirstScreen() {
  const [showBanner, setShowBanner] = useState(true);
  const article = "/blog/project-buffet-ai-agents-autonomous-trading";

  return (
    <section className="w-full mt-16 sm:mt-20">
      <SparklesPreview />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <Banner
          show={showBanner}
          onHide={() => setShowBanner(false)}
          icon={<LinkIcon className="m-px h-4 w-4 text-green-800" />}
          title={
            <>
              Read our latest research on <span className="font-semibold">Project Buffet</span>: Can our AI agents make money on its own?
            </>
          }
          action={{ label: "Read More", onClick: () => (window.location.href = article) }}
          learnMoreUrl={article}
        />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex justify-center gap-4 flex-wrap">
        <HeroPill
          href="#demo"
          label="See Our AI Solutions in Action"
          announcement="🚀 Demo"
          className="bg-blue-500/20 ring-blue-400/50 [&_div]:bg-blue-100 [&_div]:text-blue-800 [&_p]:text-blue-200 [&_svg_path]:fill-blue-200"
        />
        <HeroPill
          href="#pricing"
          label="Enterprise Packages Available"
          announcement="💼 New"
          className="bg-purple-500/20 ring-purple-400/50 [&_div]:bg-purple-100 [&_div]:text-purple-800 [&_p]:text-purple-200 [&_svg_path]:fill-purple-200"
        />
      </div>
    </section>
  );
}
