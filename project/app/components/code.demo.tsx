"use client";

/**
 * The homepage hero, exactly as it runs on www.humanloop.com.au.
 * Recovered from the live build. Please leave the markup and timings alone:
 * everything new on the site sits below it.
 */
import React from "react";
import { SparklesCore } from "@/components/ui/sparkles";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { BookOpen, Brain, ChartColumn, Lightbulb, Mail } from "lucide-react";

// Same labels as before. The links used to point at sections that did not exist.
const heroNav = [
  { name: "Solutions", url: "/services", icon: Brain },
  { name: "Research", url: "/blog/project-buffet-ai-agents-autonomous-trading", icon: ChartColumn },
  { name: "Insights", url: "/blog", icon: Lightbulb },
  { name: "Company", url: "/about", icon: BookOpen },
  { name: "Contact", url: "/contact", icon: Mail },
];

function Typewriter({ text }: { text: string }) {
  const [shown, setShown] = React.useState("");
  const [index, setIndex] = React.useState(0);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setStarted(true), 1000);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (started && index < text.length) {
      const t = setTimeout(() => {
        setShown((s) => s + text[index]);
        setIndex((i) => i + 1);
      }, 80);
      return () => clearTimeout(t);
    }
  }, [index, text, started]);

  return (
    <span>
      {shown}
      <span className="inline-block w-[2px] h-[1em] bg-white ml-1 animate-pulse" />
    </span>
  );
}

export function SparklesPreview() {
  return (
    <div className="h-[40rem] relative w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">
      <h1 className="md:text-5xl text-4xl lg:text-6xl font-bold text-center text-white relative z-20 max-w-4xl mx-auto leading-tight">
        Human in the loop Productivity
      </h1>
      <h1 className="md:text-3xl text-2xl lg:text-3xl font-bold text-center text-white relative z-20 mt-4">
        <Typewriter text="Great AI agents are better managed together." />
      </h1>
      <div className="w-[40rem] h-40 relative">
        {/* Gradients */}
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

        {/* Core component */}
        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />

        {/* Reflection */}
        <div
          className="absolute top-40 left-1/4 right-1/4 h-[calc(40rem-10rem)] transform scale-y-[-1] overflow-hidden"
          style={{ clipPath: "polygon(15% 0%, 85% 0%, 60% 100%, 40% 100%)" }}
        >
          <div className="absolute inset-x-10 top-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent h-[2px] w-3/4 blur-sm" />
          <div className="absolute inset-x-10 top-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent h-px w-3/4" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
          <SparklesCore
            background="transparent"
            minSize={0.2}
            maxSize={0.8}
            particleDensity={1000}
            className="w-full h-full"
            particleColor="#FFFFFF"
            speed={0.5}
          />
        </div>

        {/* Radial Gradient to prevent sharp edges */}
        <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]" />
      </div>

      <NavBar items={heroNav} />
    </div>
  );
}
