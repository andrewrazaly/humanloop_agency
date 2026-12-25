"use client";

/**
 * The homepage hero's animation: the typed line, the beam and the sparkles.
 * Recovered from the original live build. Please leave the beam, the sparkles
 * and the timings alone. The buttons are in components/site/first-screen.tsx.
 */
import React from "react";
import { SparklesCore } from "@/components/ui/sparkles";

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

export function SparklesPreview({ title, keyline }: { title: string[]; keyline: string }) {
  const typed = "Great AI agents are better managed together.";
  return (
    <>
      {/* The top padding only matters on short screens, where it keeps the headline out from under the menu. */}
      <div className="relative z-20 flex h-[52%] min-h-fit w-full shrink-0 flex-col items-center justify-end px-4 pb-5 pt-[4.5rem] text-center text-white sm:h-[54%] sm:pb-7 sm:pt-20">
        <h1 className="hero-title">
          <span className="hero-key">{keyline} </span>
          {title.map((line) => (
            <span key={line} className="block [text-wrap:balance]">
              {line}{" "}
            </span>
          ))}
        </h1>
        {/* The full line holds its space, so nothing below moves while it's being typed. */}
        <p className="mt-5 grid text-xl font-semibold sm:text-3xl lg:mt-7">
          <span className="invisible col-start-1 row-start-1 px-2">{typed}</span>
          <span className="sr-only">{typed}</span>
          <span aria-hidden className="col-start-1 row-start-1 px-2">
            <Typewriter text={typed} />
          </span>
        </p>
      </div>
      <div className="w-[40rem] h-40 shrink-0 relative">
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
    </>
  );
}
