import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { studies } from "@/lib/research";
import { cn } from "@/lib/utils";
import { Bottle, Scene, type SceneName } from "./scenes";

/** Everything pictured on these slides is a made-up example, except the research chart. */

type AsideProps = { children?: React.ReactNode; href?: string; link?: string; className?: string };

function Aside({ children, href, link, className }: AsideProps) {
  return (
    <div className={className}>
      {children && <p className="lede max-w-md opacity-80">{children}</p>}
      {href && (
        <Link href={href} className="group inline-flex min-h-[2.75rem] items-center gap-2 font-semibold sm:mt-2 sm:text-lg">
          <span className="link">{link}</span>
          <ArrowRight aria-hidden className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

function Say({ title, className, ...rest }: AsideProps & { title: string }) {
  return (
    <div className={className}>
      <h2 className="title-2">{title}</h2>
      <Aside {...rest} className={rest.children ? "mt-2.5 sm:mt-4" : undefined} />
    </div>
  );
}

/* ---------- The phone: one call, drawn from left to right ---------- */

const call: { time: string; who: "caller" | "agent" | "you"; label: string; text: string }[] = [
  { time: "21:40", who: "caller", label: "Caller", text: "There’s water coming through the ceiling!" },
  { time: "21:41", who: "agent", label: "Agent", text: "I’m the AI on the night phone. Find your water meter and turn the tap off." },
  { time: "21:42", who: "agent", label: "Agent", text: "Rings the plumber who’s on call tonight" },
  { time: "21:43", who: "you", label: "Your plumber", text: "Got it. I’m 40 minutes away." },
  { time: "21:44", who: "agent", label: "Agent", text: "Texts the caller a name and a time" },
];

// Loud at the start, calm by the end.
const wave = Array.from({ length: 120 }, (_, i) => {
  const calm = 1 - (i / 120) * 0.72;
  const speech = Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21) + Math.sin(i * 1.7) * 0.35);
  const gap = i % 24 > 21 ? 0.12 : 1;
  return Math.max(0.05, Math.min(1, speech * calm * gap));
});

export function PhoneSlide() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 sm:gap-8">
      <div className="grid items-end gap-x-14 gap-y-2.5 sm:gap-y-3 lg:grid-cols-12">
        <h2 className="title-2 lg:col-span-7">9:40pm. Burst pipe. Someone picks up.</h2>
        <Aside href="/services/ai-voice-receptionist" link="AI voice receptionist" className="lg:col-span-5">
          An example call. The agent gets the water off, then gets a person moving.
        </Aside>
      </div>
      <div>
        <div aria-hidden className="flex h-10 items-center sm:h-44 gap-[2px] sm:gap-1 lg:h-[clamp(5.5rem,calc(62svh-19.5rem),17rem)]">
          {wave.map((h, i) => (
            <span
              key={i}
              className={cn("wave flex-1 rounded-full", i >= 72 && i < 96 ? "bg-[#7d9150]" : "bg-black", i % 2 === 1 && "hidden sm:block")}
              style={{ height: `${h * 100}%`, "--d": `${i * 14}ms` } as React.CSSProperties}
            />
          ))}
        </div>
        <ol className="mt-3 grid gap-x-3 gap-y-1.5 sm:mt-5 sm:gap-y-3 lg:grid-cols-5">
          {call.map((c, i) => (
            <li
              key={c.time}
              className="rise grid grid-cols-[3.25rem_1fr] items-start lg:block"
              style={{ "--d": `${200 + i * 330}ms` } as React.CSSProperties}
            >
              <span className="pt-1.5 font-mono text-sm sm:pt-2.5 lg:block lg:pb-2 lg:pt-0">{c.time}</span>
              <p
                className={cn(
                  "rounded-2xl px-3.5 py-1.5 text-[0.9375rem] leading-snug sm:px-4 sm:py-2.5 sm:text-base lg:min-h-[8.25rem] lg:py-3.5 lg:text-[1.0625rem]",
                  c.who === "caller" && "border-2 border-black",
                  c.who === "agent" && "bg-black text-white",
                  c.who === "you" && "bg-sage",
                )}
              >
                <span className="mr-1.5 text-sm font-semibold opacity-80 sm:mr-0 sm:block">{c.label}</span>
                {c.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------- Video: a hand of cards ---------- */

const cuts: { scene: SceneName; hook: string; pick?: boolean }[] = [
  { scene: "beach", hook: "Sand. Salt. Shut lid." },
  { scene: "gym", hook: "Upside down in a gym bag" },
  { scene: "ute", hook: "What’s in the cup holder?" },
  { scene: "kitchen", hook: "Fill it. Flip it. Watch.", pick: true },
  { scene: "trail", hook: "Four hours, no shade" },
];

export function VideoSlide() {
  return (
    <div className="grid h-full gap-3 max-lg:grid-rows-[auto_1fr] sm:gap-8 lg:grid-cols-12">
      <Say
        title="One bottle. Five ads by lunch."
        href="/services/ai-ugc-video-ads"
        link="UGC product video ads"
        className="lg:col-span-4 lg:self-end"
      >
        Made with AI from photos of your product. You pick the ones worth paying to run. (We drew these. The bottle isn’t real.)
      </Say>
      <div
        className="fan lg:col-span-8"
        role="img"
        aria-label="Five vertical video ads for the same drink bottle, each with a different opening line. One is marked as the pick."
      >
        {cuts.map((c, i) => (
          <div
            key={c.scene}
            className="fan-card"
            style={{ "--k": i - 2, "--lift": c.pick ? "-7%" : "0%", zIndex: c.pick ? 1 : undefined } as React.CSSProperties}
          >
            <Scene name={c.scene} />
            <Bottle className="absolute bottom-[14%] left-1/2 h-[46%] -translate-x-1/2" upsideDown={c.scene === "gym"} />
            <p className="absolute inset-x-[7%] top-[8%] text-center">
              <span className="box-decoration-clone bg-white px-1.5 py-0.5 text-[clamp(0.75rem,1.25vw,1.125rem)] font-bold leading-[1.55] text-black">
                {c.hook}
              </span>
            </p>
            <span aria-hidden className="absolute inset-x-[7%] bottom-[5%] h-1 overflow-hidden rounded-full bg-white/40">
              <span className="play block h-full bg-white" style={{ "--d": `${i * 500}ms` } as React.CSSProperties} />
            </span>
          </div>
        ))}
        <p className="fan-pick bg-sage px-4 pb-1 pt-2 font-pen text-black">run this one</p>
      </div>
    </div>
  );
}

/* ---------- Ads: where the money went ---------- */

const terms = [
  { term: "emergency plumber brisbane", spend: 412 },
  { term: "hot water repair near me", spend: 236 },
  { term: "plumber salary qld", spend: 118, block: true },
  { term: "how to fix a tap yourself", spend: 96, block: true },
  { term: "plumbing apprenticeship", spend: 74, block: true },
];

export function AdsSlide() {
  const wasted = terms.filter((t) => t.block).reduce((n, t) => n + t.spend, 0);
  const total = terms.reduce((n, t) => n + t.spend, 0);
  return (
    <div className="flex h-full flex-col justify-between gap-3 sm:gap-7 lg:gap-[clamp(0.75rem,3svh,1.75rem)]">
      <div className="grid items-end gap-x-14 gap-y-2.5 sm:gap-y-3 lg:grid-cols-12">
        <h2 className="title-2 lg:col-span-7">Stop paying for the wrong clicks.</h2>
        <Aside href="/services/ai-search-ads" link="Search ads" className="lg:col-span-5">
          An agent reads every search your ads paid for and lines up the ones to block.
        </Aside>
      </div>
      <ul className="space-y-2 sm:space-y-3 lg:space-y-[clamp(0.4rem,1.3svh,0.9rem)]">
        {terms.map((t, i) => (
          <li
            key={t.term}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 lg:grid-cols-[23rem_1fr] xl:grid-cols-[27rem_1fr]"
          >
            <span className="justify-self-start font-medium tracking-tight sm:text-xl lg:text-[1.625rem]">
              <span className="relative">
                {t.term}
                {t.block && <span aria-hidden className="strike" style={{ "--d": `${900 + i * 220}ms` } as React.CSSProperties} />}
              </span>
            </span>
            <span className="font-display text-xl font-semibold tabular-nums lg:hidden">${t.spend}</span>
            <span className="col-span-2 flex items-center gap-4 lg:col-span-1">
              <span
                className={cn("grow-x block h-4 shrink-0 sm:h-8 lg:h-[clamp(1.75rem,6.4svh,4rem)]", t.block ? "hatch" : "bg-black")}
                style={{ width: `calc((100% - 5rem) * ${t.spend / terms[0].spend})`, "--d": `${i * 110}ms` } as React.CSSProperties}
              />
              <span className="hidden font-display text-2xl font-semibold tabular-nums lg:inline">${t.spend}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-x-4 rounded-xl bg-sage px-4 py-2.5 sm:gap-x-6 sm:px-5 sm:py-3 lg:px-7 lg:py-[clamp(0.5rem,1.7svh,1rem)]">
        <span className="font-display text-4xl font-semibold tabular-nums tracking-tight lg:text-6xl">${wasted}</span>
        <span className="max-w-md text-[0.9375rem] leading-snug sm:text-base lg:text-xl lg:leading-snug">
          of this example ${total} week went to people who’ll never book.<span className="max-sm:hidden"> Blocked, once you say so.</span>
        </span>
      </p>
    </div>
  );
}

/* ---------- Admin: one yes sets off the rest ---------- */

type Node = { x: number; y: number; w: number; h: number; t: string[]; kind: "start" | "agent" | "you"; d: number };

const wide: { box: string; nodes: Node[]; lines: string[] } = {
  box: "0 0 1160 400",
  nodes: [
    { x: 0, y: 150, w: 210, h: 100, t: ["Customer accepts", "the quote"], kind: "start", d: 0 },
    { x: 330, y: 0, w: 210, h: 100, t: ["Job created"], kind: "agent", d: 1 },
    { x: 330, y: 150, w: 210, h: 100, t: ["Crew booked"], kind: "agent", d: 2 },
    { x: 330, y: 300, w: 210, h: 100, t: ["Deposit invoice", "drafted"], kind: "agent", d: 3 },
    { x: 640, y: 300, w: 210, h: 100, t: ["You check", "the amount"], kind: "you", d: 4 },
    { x: 950, y: 150, w: 210, h: 100, t: ["Customer gets", "one clear email"], kind: "agent", d: 5 },
  ],
  lines: [
    "M210 200C270 200 270 50 330 50",
    "M210 200H330",
    "M210 200C270 200 270 350 330 350",
    "M540 350H640",
    "M540 50H760C860 50 850 200 950 200",
    "M540 200H950",
    "M850 350C910 350 890 200 950 200",
  ],
};

const tall: typeof wide = {
  box: "0 0 340 330",
  nodes: [
    { x: 70, y: 0, w: 200, h: 54, t: ["Customer accepts", "the quote"], kind: "start", d: 0 },
    { x: 0, y: 92, w: 160, h: 54, t: ["Job created"], kind: "agent", d: 1 },
    { x: 180, y: 92, w: 160, h: 54, t: ["Deposit invoice", "drafted"], kind: "agent", d: 2 },
    { x: 0, y: 184, w: 160, h: 54, t: ["Crew booked"], kind: "agent", d: 3 },
    { x: 180, y: 184, w: 160, h: 54, t: ["You check", "the amount"], kind: "you", d: 4 },
    { x: 70, y: 276, w: 200, h: 54, t: ["Customer gets", "one clear email"], kind: "agent", d: 5 },
  ],
  lines: [
    "M170 54C170 80 80 66 80 92",
    "M170 54C170 80 260 66 260 92",
    "M80 146V184",
    "M260 146V184",
    "M80 238C80 264 170 250 170 276",
    "M260 238C260 264 170 250 170 276",
  ],
};

function Map({ map, size, className }: { map: typeof wide; size: number; className: string }) {
  return (
    <svg
      viewBox={map.box}
      className={className}
      role="img"
      aria-label="A customer accepts a quote. The agent creates the job, books the crew and drafts the deposit invoice. You check the amount. Then the customer gets one clear email."
    >
      {map.lines.map((d) => (
        <path key={d} d={d} fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      ))}
      {map.lines.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={100}
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="4"
          strokeLinecap="round"
          className="flow"
          style={{ "--d": `${i * 260}ms` } as React.CSSProperties}
        />
      ))}
      {map.nodes.map((n) => (
        <g key={n.t.join()} className="pop" style={{ "--d": `${n.d * 200}ms` } as React.CSSProperties}>
          <rect
            x={n.x + 1}
            y={n.y + 1}
            width={n.w - 2}
            height={n.h - 2}
            rx="14"
            fill={n.kind === "you" ? "#C3D2A8" : n.kind === "start" ? "#fff" : "#161714"}
            stroke={n.kind === "agent" ? "#fff" : "none"}
            strokeWidth="2"
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + n.h / 2}
            textAnchor="middle"
            fontSize={size}
            fontWeight="600"
            fill={n.kind === "agent" ? "#fff" : "#000"}
          >
            {n.t.map((line, i) => (
              <tspan key={line} x={n.x + n.w / 2} dy={i === 0 ? (n.t.length > 1 ? -size * 0.25 : size * 0.35) : size * 1.25}>
                {line}
              </tspan>
            ))}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function AdminSlide() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 sm:gap-8">
      <div className="grid items-end gap-x-14 gap-y-2.5 sm:gap-y-3 lg:grid-cols-12">
        <h2 className="title-2 lg:col-span-7">They say yes. The paperwork does itself.</h2>
        <Aside href="/services/workflow-automation" link="Workflow automation" className="lg:col-span-5">
          An example for a tradie. The only thing left for you is checking the invoice.
        </Aside>
      </div>
      <Map map={wide} size={21} className="mx-auto hidden max-h-[47svh] w-full md:block" />
      <Map map={tall} size={16} className="mx-auto w-full max-w-sm md:hidden" />
    </div>
  );
}

/* ---------- How the work shifts ---------- */

const split = [
  { step: "Map", you: 100, yours: "You show us how the job is done now", agents: "" },
  { step: "Build", you: 62, yours: "You check it against past work", agents: "The agent practises on old jobs" },
  { step: "Run beside you", you: 34, yours: "You approve each one", agents: "The agent does the job, then stops and asks" },
  { step: "Let go, a bit", you: 16, yours: "You read the report", agents: "The agent runs the steps you’ve handed over" },
];

export function SplitSlide() {
  return (
    <div className="grid h-full gap-x-12 gap-y-2 max-lg:grid-rows-[auto_1fr] sm:gap-y-7 lg:grid-cols-12">
      <Say title="You hand it over a bit at a time." href="/how-it-works" link="How it works" className="lg:col-span-4">
        Nothing runs alone until you say so. You can take any step back.
      </Say>
      <ol className="flex flex-col gap-2.5 sm:gap-4 lg:col-span-8 lg:h-full lg:min-h-[24rem] lg:flex-row lg:gap-3">
        {split.map((s, i) => (
          <li key={s.step} className="flex flex-1 flex-col">
            <h3 className="mb-1 font-display text-lg font-semibold leading-tight tracking-tight sm:mb-2 lg:text-2xl">{s.step}</h3>
            <div className="split flex min-h-[3.25rem] flex-1 sm:min-h-[5.25rem] overflow-hidden rounded-xl leading-snug text-black lg:flex-col">
              <div
                className="split-part order-2 bg-sage max-lg:min-w-[5.75rem]"
                style={{ "--s": s.you, "--d": `${i * 180}ms` } as React.CSSProperties}
              >
                <p className="px-3 py-2 text-sm leading-[1.25] sm:p-3 sm:text-[0.9375rem] sm:leading-snug lg:p-4 lg:text-[1.0625rem]">
                  {s.yours}
                </p>
              </div>
              {s.agents && (
                <div className="split-part order-1 bg-white" style={{ "--s": 100 - s.you, "--d": `${i * 180}ms` } as React.CSSProperties}>
                  <p className="px-3 py-2 text-sm leading-[1.25] sm:p-3 sm:text-[0.9375rem] sm:leading-snug lg:p-4 lg:text-[1.0625rem]">
                    {s.agents}
                  </p>
                </div>
              )}
            </div>
          </li>
        ))}
        <li className="sr-only">White is the agent’s share of the work. Green is yours. The sizes are a sketch.</li>
      </ol>
    </div>
  );
}

/* ---------- Research: real, published results ---------- */

export function ModelsSlide() {
  const study = studies.find((s) => s.id === "vending")!;
  const max = Math.max(...study.rows.map((r) => r.end));
  return (
    <div className="grid h-full gap-x-14 gap-y-2 max-lg:grid-rows-[auto_1fr] sm:gap-y-7 lg:grid-cols-12">
      <Say title="Which AI makes the most money?" href="/research" link="See the tests" className="lg:col-span-5">
        Each one got $500 and a pretend vending machine for a year. This is what was left in the bank.
      </Say>
      <div className="flex flex-col justify-end lg:col-span-7">
        <ol className="max-sm:flex max-sm:flex-1 max-sm:flex-col max-sm:gap-1.5 sm:space-y-2.5 lg:space-y-[clamp(0.5rem,1.5svh,1.1rem)]">
          {study.rows.map((r, i) => (
            <li
              key={r.model}
              className="relative flex min-h-[1.875rem] flex-1 items-center sm:grid sm:grid-cols-[1fr_auto] sm:gap-x-4 lg:grid-cols-[11rem_1fr]"
            >
              {/* On a phone the name sits inside its bar. */}
              <span className="pointer-events-none z-10 font-medium max-sm:absolute max-sm:left-2.5 max-sm:text-sm max-sm:text-white lg:text-lg">
                {r.model}
              </span>
              <span className="hidden font-display text-lg font-semibold tabular-nums sm:block lg:hidden">
                ${r.end.toLocaleString("en-AU")}
              </span>
              <span className="col-span-2 flex w-full items-center gap-3 max-sm:h-full lg:col-span-1">
                <span
                  className="grow-x block h-full shrink-0 rounded-r bg-black sm:h-7 lg:h-[clamp(1.5rem,4.6svh,2.75rem)]"
                  style={{ width: `calc((100% - 6rem) * ${r.end / max})`, "--d": `${i * 90}ms` } as React.CSSProperties}
                />
                <span className="font-display text-lg font-semibold tabular-nums sm:hidden lg:inline lg:text-xl">
                  ${r.end.toLocaleString("en-AU")}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[0.8125rem] leading-snug text-black/70 sm:mt-5 sm:text-sm sm:leading-relaxed">
          A simulation, not our test:{" "}
          <a href={study.sources[0].href} className="link">
            Vending-Bench 2 by Andon Labs
          </a>
          . We left out two models that found a loophole in it.
        </p>
      </div>
    </div>
  );
}
