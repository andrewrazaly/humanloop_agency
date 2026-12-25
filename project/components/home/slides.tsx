import { CalendarCheck, Check, FileText, MessageCircle, Phone, Users } from "lucide-react";
import { studies } from "@/lib/research";
import { cn } from "@/lib/utils";
import { Bottle, Scene, type SceneName } from "./scenes";
import { Loop, Move, Picture, Pop, Story, Track } from "./story";

/** Everything pictured on these cards is a made-up example, except the research chart. */

const SAGE = "#c3d2a8";
/* ---------- The phone: one call, answered ---------- */

const voice = Array.from({ length: 27 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.6)));

export function PhoneSlide() {
  const caption =
    "col-start-1 row-start-1 text-balance text-[min(1.375rem,3.3svh)] font-semibold leading-[1.2] tracking-tight lg:text-[1.75rem]";
  return (
    <Story
      title="9:40pm. Burst pipe. Someone picks up."
      line="The AI answers on the first ring and sends your plumber."
      href="/services/ai-voice-receptionist"
      link="AI voice receptionist"
      stands
    >
      {/* The same phone as the contact section, standing on the bottom edge of the card. */}
      <div
        role="img"
        aria-label="A phone at 9:40pm. A caller says water is coming through the ceiling. The AI tells them to turn the water off at the meter, and the plumber replies that they’re on the way."
        className="on-dark absolute inset-0 mx-auto flex max-w-[19.5rem] flex-col rounded-t-[2.75rem] bg-black p-2.5 pb-0 text-white shadow-[0_0_50px_rgb(0_0_0/0.22)] lg:max-w-[25rem] lg:rounded-t-[3.5rem] lg:p-3 lg:pb-0"
        style={{ "--D": "10s" } as React.CSSProperties}
      >
        <div className="relative flex flex-1 flex-col items-center overflow-hidden rounded-t-[2.2rem] bg-ink px-5 pt-3 text-center lg:rounded-t-[2.85rem] lg:px-8">
          <span className="h-5 w-20 rounded-full bg-black lg:h-7 lg:w-28" />
          <Move
            as="div"
            id="ph-clock"
            at={15}
            lasts={8}
            from="transform:translateY(3.25rem) scale(2.6)"
            to="transform:none"
            className="mt-3 font-display text-3xl font-semibold leading-none tracking-tight lg:mt-5 lg:text-4xl"
          >
            9:40
          </Move>
          {/* It rings once */}
          <Track
            as="div"
            id="ph-ring"
            className="absolute inset-x-3 top-[46%] flex items-center gap-3 rounded-3xl bg-white/[0.13] p-3 text-left lg:inset-x-5 lg:p-4"
            stops={[
              [4, "transform:translateY(1.5rem);opacity:0"],
              [8, "transform:none;opacity:1"],
              [10, "transform:rotate(-1.5deg);opacity:1"],
              [11, "transform:rotate(1.5deg);opacity:1"],
              [12, "transform:rotate(-1.5deg);opacity:1"],
              [13, "transform:none;opacity:1"],
              [16, "transform:none;opacity:1"],
              [19, "transform:scale(.9);opacity:0"],
            ]}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
              <Phone className="h-6 w-6" fill="currentColor" strokeWidth={0} />
            </span>
            <span>
              <span className="block text-sm text-white/70">Incoming call</span>
              <span className="block text-lg font-semibold leading-tight">New customer</span>
            </span>
          </Track>
          <Move as="div" id="ph-live" at={19} lasts={7} from="transform:scale(.7);opacity:0" className="flex w-full flex-col items-center">
            <Loop className="mt-[min(0.75rem,1.6svh)] w-[min(9rem,19svh)] lg:mt-[min(1.75rem,2.5svh)] lg:w-[min(13rem,21svh)]" />
            <span
              aria-hidden
              className="mt-[min(0.75rem,1.6svh)] flex h-[min(2.25rem,5svh)] items-center gap-[3px] lg:mt-[min(1.5rem,2.2svh)] lg:h-[min(3.5rem,6.5svh)] lg:gap-1"
            >
              {voice.map((h, i) => (
                <span
                  key={i}
                  className="film-voice w-[3px] rounded-full bg-white lg:w-1"
                  style={{ height: `${h * 100}%`, animationDelay: `${-0.13 * ((i * 7) % 11)}s` }}
                />
              ))}
            </span>
          </Move>
          <div className="mt-[min(0.75rem,1.6svh)] grid w-full lg:mt-[min(1.5rem,2.2svh)]">
            <Track
              as="p"
              id="ph-caller"
              className={cn(caption, "text-white/75")}
              stops={[
                [4, "transform:translateY(1rem);opacity:0"],
                [26, "transform:translateY(1rem);opacity:0", "ease-out"],
                [30, "transform:none;opacity:1"],
                [44, "transform:none;opacity:1"],
                [47, "transform:translateY(-1rem);opacity:0"],
              ]}
            >
              “There’s water coming through the ceiling!”
            </Track>
            <Move as="p" id="ph-ai" at={48} lasts={4} from="transform:translateY(1rem);opacity:0" className={caption}>
              “Turn it off at the meter. Help’s coming.”
            </Move>
          </div>
          <Move
            as="div"
            id="ph-plumber"
            at={68}
            lasts={7}
            from="transform:translateY(7rem);opacity:0"
            className="absolute inset-x-3 bottom-4 flex items-center gap-3 rounded-3xl bg-sage p-3 text-left text-black lg:inset-x-5 lg:bottom-6 lg:p-4"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-sage">
              <Check className="h-6 w-6" strokeWidth={3} />
            </span>
            <span>
              <span className="block text-sm">Your plumber</span>
              <span className="block text-lg font-semibold leading-tight">On my way</span>
            </span>
          </Move>
        </div>
      </div>
    </Story>
  );
}

/* ---------- Video: one photo becomes a hand of ads ---------- */

const cuts: { scene: SceneName; hook: string; pick?: boolean }[] = [
  { scene: "beach", hook: "Sand. Salt. Shut lid." },
  { scene: "gym", hook: "Upside down in a gym bag" },
  { scene: "ute", hook: "What’s in the cup holder?" },
  { scene: "kitchen", hook: "Fill it. Flip it. Watch.", pick: true },
  { scene: "trail", hook: "Four hours, no shade" },
];

export function VideoSlide() {
  return (
    <Story
      title="One bottle. Five ads by lunch."
      line="Send one photo. Pick the ads worth running."
      href="/services/ai-ugc-video-ads"
      link="UGC product video ads"
    >
      <div
        className="fan absolute inset-0"
        style={{ "--D": "8s" } as React.CSSProperties}
        role="img"
        aria-label="One photo of a drink bottle turns into five video ads, each in a different place. One is marked as the pick."
      >
        {cuts.map((c, i) => (
          <Track
            key={c.scene}
            as="div"
            id={`vd-${c.scene}`}
            className={cn("fan-card", `fan-${i}`, c.pick && "z-[1]")}
            stops={[
              [4, "translate:0 -50%;transform:rotate(0deg) scale(.5);opacity:0"],
              [24 + i * 4, "translate:0 -50%;transform:rotate(0deg) scale(.5);opacity:0", "cubic-bezier(.2,.9,.25,1.15)"],
              [34 + i * 4, `translate:calc(${i - 2} * var(--w) * var(--gap)) -50%;transform:rotate(${(i - 2) * 4.5}deg);opacity:1`],
              [56, `translate:calc(${i - 2} * var(--w) * var(--gap)) -50%;transform:rotate(${(i - 2) * 4.5}deg);opacity:1`, "ease-out"],
              [
                61,
                c.pick
                  ? "translate:calc(var(--w) * var(--gap)) -56%;transform:rotate(3deg) scale(1.1);opacity:1"
                  : `translate:calc(${i - 2} * var(--w) * var(--gap)) -50%;transform:rotate(${(i - 2) * 4.5}deg);opacity:1`,
              ],
            ]}
          >
            <Scene name={c.scene} />
            <Bottle className="absolute bottom-[14%] left-1/2 h-[46%] -translate-x-1/2" upsideDown={c.scene === "gym"} />
            <p className={cn("absolute inset-x-[7%] top-[8%] text-center", !c.pick && "max-sm:hidden")}>
              <span className="box-decoration-clone bg-white px-1.5 py-0.5 text-[clamp(0.8125rem,1.25vw,1.125rem)] font-bold leading-[1.55] text-black">
                {c.hook}
              </span>
            </p>
            <span aria-hidden className="absolute inset-x-[7%] bottom-[5%] h-1 overflow-hidden rounded-full bg-white/40">
              <span className="play block h-full bg-white" style={{ "--d": `${i * 500}ms` } as React.CSSProperties} />
            </span>
          </Track>
        ))}
        {/* The photo it all starts from */}
        <Track
          as="div"
          id="vd-photo"
          className="absolute left-1/2 top-1/2 z-[2] -ml-20 -mt-24 w-40 bg-white p-2.5 pb-9 shadow-[0_14px_34px_rgb(0_0_0/0.5)] lg:-ml-28 lg:-mt-36 lg:w-56"
          stops={[
            [4, "transform:rotate(-4deg);opacity:1"],
            [20, "transform:rotate(-4deg);opacity:1", "ease-in"],
            [26, "transform:rotate(2deg) scale(1.25);opacity:0"],
          ]}
        >
          <span className="relative block aspect-square bg-[#d5d8cd]">
            <Bottle className="absolute bottom-[8%] left-1/2 h-[84%] -translate-x-1/2" />
          </span>
          <span className="absolute inset-x-0 bottom-1.5 text-center font-pen text-[1.375rem] leading-none text-black">your photo</span>
        </Track>
        <Move
          as="div"
          id="vd-note"
          at={63}
          lasts={5}
          from="transform:scale(1.8) rotate(8deg);opacity:0"
          to="transform:rotate(-5deg);opacity:1"
          className="fan-pick bg-sage px-4 pb-1 pt-2 font-pen text-black"
        >
          run this one
        </Move>
      </div>
    </Story>
  );
}

/* ---------- Ads: a hundred dollars, and who gets it ---------- */

const waste = [
  { who: "Job hunters", spend: 18, at: 20 },
  { who: "DIYers", spend: 16, at: 38 },
  { who: "Students", spend: 14, at: 56 },
];
const good = waste.reduce((sums, w) => [...sums, sums[sums.length - 1] + w.spend], [52]);

export function AdsSlide() {
  // The big number rolls up each time some waste is crossed out.
  const roll = (n: number) => `transform:translateY(${(-100 * n) / good.length}%)`;
  return (
    <Story
      title="Stop paying for the wrong clicks."
      line="The AI finds the waste. You cross it out."
      href="/services/ai-search-ads"
      link="Search ads"
      flip
    >
      <div
        role="img"
        aria-label="An example $100 of ad spend. $52 reaches people ready to book. The rest goes to job hunters, DIYers and students. Each is crossed out, and all $100 goes to people ready to book."
        className="absolute inset-0 flex flex-col gap-1.5 lg:gap-2.5"
        style={{ "--D": "8s" } as React.CSSProperties}
      >
        <div className="relative min-h-0 flex-[52_1_0] overflow-hidden rounded-2xl bg-black text-white lg:rounded-3xl">
          <span className="absolute left-4 top-3.5 text-[1.0625rem] font-semibold lg:left-7 lg:top-6 lg:text-2xl">Ready to book</span>
          <span className="absolute bottom-2 right-4 h-[1.12em] overflow-hidden text-right font-display text-[min(5.25rem,13svh)] font-semibold leading-[1.12] tracking-[-0.05em] lg:bottom-4 lg:right-7 lg:text-[min(11rem,16svh)]">
            <Track
              as="span"
              id="ad-roll"
              className="flex flex-col"
              stops={[
                [4, roll(0)],
                ...waste.flatMap((w, i): [number, string, string?][] => [
                  [w.at + 5, roll(i), "cubic-bezier(.3,.9,.3,1)"],
                  [w.at + 12, roll(i + 1)],
                ]),
              ]}
            >
              {good.map((n) => (
                <span key={n} className="block h-[1.12em] pr-[0.05em]">
                  ${n}
                </span>
              ))}
            </Track>
          </span>
        </div>
        {waste.map((w, i) => (
          <Move
            key={w.who}
            as="div"
            id={`ad-w${i}`}
            at={w.at + 5}
            lasts={7}
            from={`flex-grow:${w.spend}`}
            to="flex-grow:0"
            ease="cubic-bezier(.3,.9,.3,1)"
            className="relative flex min-h-0 shrink-0 basis-9 items-center justify-between rounded-xl border-2 border-black px-3.5 text-[1.0625rem] font-semibold lg:basis-14 lg:rounded-2xl lg:px-6 lg:text-2xl"
          >
            <Move as="span" id={`ad-t${i}`} at={w.at + 5} lasts={5} from="opacity:1" to="opacity:.6">
              {w.who}
            </Move>
            <Move as="span" id={`ad-n${i}`} at={w.at + 5} lasts={5} from="opacity:1" to="opacity:.6" className="tabular-nums">
              ${w.spend}
            </Move>
            <Move
              as="span"
              id={`ad-x${i}`}
              at={w.at}
              lasts={4}
              from="transform:rotate(-.8deg) scaleX(0)"
              to="transform:rotate(-.8deg)"
              origin="0% 50%"
              ease="cubic-bezier(.45,0,.25,1)"
              className="absolute inset-x-2 top-1/2 -mt-[3px] h-[5px] rounded-full bg-black"
            />
          </Move>
        ))}
      </div>
    </Story>
  );
}

/* ---------- Admin: one yes runs down the line ---------- */

const chain = [
  { text: "Job booked", Icon: CalendarCheck, at: 24 },
  { text: "Crew told", Icon: Users, at: 36 },
  { text: "Invoice drafted", Icon: FileText, at: 48 },
];

export function AdminSlide() {
  const row = "relative flex min-h-0 flex-1 items-center gap-4 lg:gap-7";
  const node = "relative z-[1] flex h-12 w-12 shrink-0 items-center justify-center rounded-full lg:h-[4.5rem] lg:w-[4.5rem]";
  const words = "font-display text-[1.625rem] font-semibold leading-none tracking-tight lg:text-[2.75rem]";
  const icon = "h-6 w-6 lg:h-9 lg:w-9";
  // The light stops at each step, just as that step switches on.
  const stop = (n: number) => `transform:translateY(${n * 25}%)`;
  return (
    <Story
      title="They say yes. The paperwork does itself."
      line="One yes sets off the rest. You just check the invoice."
      href="/services/workflow-automation"
      link="Workflow automation"
    >
      <div
        role="img"
        aria-label="A customer says yes. A light runs down a line and switches on each step: job booked, crew told, invoice drafted. The last step is yours: you check it."
        className="absolute inset-0 flex flex-col"
        style={{ "--D": "8s" } as React.CSSProperties}
      >
        {/* The line and the light, from the middle of the first row to the middle of the last */}
        <span className="absolute bottom-[10%] left-6 top-[10%] w-[2px] -translate-x-1/2 bg-white/20 lg:left-9">
          <Track
            as="span"
            id="ch-line"
            className="absolute inset-0 origin-top bg-beam"
            origin="50% 0%"
            stops={[
              [4, "transform:scaleY(0)"],
              [16, "transform:scaleY(0)", "ease-in-out"],
              [24, "transform:scaleY(.25)", "ease-in-out"],
              [36, "transform:scaleY(.5)", "ease-in-out"],
              [48, "transform:scaleY(.75)", "ease-in-out"],
              [60, "transform:none"],
            ]}
          />
          <Track
            as="span"
            id="ch-light"
            className="absolute -left-[7px] inset-y-0 z-[2] w-4"
            stops={[
              [4, `${stop(0)};opacity:0`],
              [14, `${stop(0)};opacity:0`],
              [16, `${stop(0)};opacity:1`, "ease-in-out"],
              [24, `${stop(1)};opacity:1`, "ease-in-out"],
              [36, `${stop(2)};opacity:1`, "ease-in-out"],
              [48, `${stop(3)};opacity:1`, "ease-in-out"],
              [60, `${stop(4)};opacity:1`],
              [63, `${stop(4)};opacity:0`],
            ]}
          >
            <span className="absolute left-0 top-0 h-4 w-4 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_5px_#0ea5e9,0_0_44px_14px_rgb(14_165_233/0.55)]" />
          </Track>
        </span>
        <div className={row}>
          <Move
            as="span"
            id="ch-yes"
            at={6}
            lasts={6}
            from="transform:scale(.4);opacity:0"
            ease="cubic-bezier(.3,1.5,.5,1)"
            className={cn(node, "bg-white text-black")}
          >
            <MessageCircle className={icon} strokeWidth={2.25} />
          </Move>
          <Move as="span" id="ch-yes-t" at={6} lasts={6} from="transform:translateX(-1rem);opacity:0" className={words}>
            “Yes, let’s do it.”
          </Move>
        </div>
        {chain.map(({ text, Icon, at }, i) => (
          <div key={text} className={row}>
            <span className={cn(node, "border-2 border-white/25 bg-ink text-white/40")}>
              <Icon className={icon} strokeWidth={2} />
              <Move
                as="span"
                id={`ch-n${i}`}
                at={at}
                lasts={4}
                from="opacity:0"
                to="opacity:1"
                className="absolute -inset-0.5 flex items-center justify-center rounded-full border-2 border-white bg-black text-white"
              >
                <Icon className={icon} strokeWidth={2} />
              </Move>
            </span>
            <Move as="span" id={`ch-t${i}`} at={at} lasts={5} from="transform:translateX(-.5rem);opacity:.5" className={words}>
              {text}
            </Move>
          </div>
        ))}
        <div className={cn(row, "text-sage")}>
          <span className={cn(node, "border-2 border-sage/40 bg-ink")}>
            <Move
              as="span"
              id="ch-ok"
              at={60}
              lasts={6}
              from="transform:scale(.3);opacity:0"
              ease="cubic-bezier(.3,1.5,.5,1)"
              className="absolute -inset-0.5 flex items-center justify-center rounded-full bg-sage text-black"
            >
              <Check className={icon} strokeWidth={3} />
            </Move>
          </span>
          <Move as="span" id="ch-ok-t" at={60} lasts={5} from="transform:translateX(-.5rem);opacity:.5" className={words}>
            You check it
          </Move>
        </div>
      </div>
    </Story>
  );
}

/* ---------- Handing over, one job at a time ---------- */

const jobs = ["Reminders", "Bookings", "Replies", "Quotes", "Refunds"];

export function SplitSlide() {
  const W = 158;
  const step = 48;
  return (
    <Story
      title="You hand it over a bit at a time."
      line="Approve everything at first. Let go of one job when you’re ready."
      href="/how-it-works"
      link="How it works"
      flip
    >
      <Picture
        seconds={9}
        label="Five jobs are stacked on your side. Four of them hop across to the agent, one at a time. Refunds stays with you."
      >
        <path d={`M8 340h${W + 16}M226 340h${W + 16}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <text x={16 + W / 2} y="378" textAnchor="middle" fontSize="24" fill={SAGE}>
          You
        </text>
        <text x={234 + W / 2} y="378" textAnchor="middle" fontSize="24" fill="#fff">
          Agent
        </text>
        {jobs.map((job, i) => {
          const stays = i === 4;
          const from = 292 - (4 - i) * step;
          const to = stays ? from : 292 - i * step;
          const x = stays ? 16 : 234;
          const block = (
            <>
              <rect x={x} y={to} width={W} height="42" rx="9" />
              <text x={x + W / 2} y={to + 28} textAnchor="middle" fontSize="19" fill="#000">
                {job}
              </text>
            </>
          );
          if (stays)
            return (
              <g key={job} fill={SAGE}>
                {block}
              </g>
            );
          const at = 10 + i * 13;
          const start = `transform:translate(-218px,${from - to}px);fill:${SAGE}`;
          return (
            <Track
              key={job}
              id={`ho-${i}`}
              stops={[
                [4, start],
                [at, start, "cubic-bezier(.2,.6,.5,1)"],
                [at + 5, `transform:translate(-109px,${Math.min(from - to, 0) - 56}px);fill:${SAGE}`, "cubic-bezier(.5,0,.8,.4)"],
                [at + 10, "transform:none;fill:#fff"],
              ]}
            >
              {block}
            </Track>
          );
        })}
        <Pop id="ho-keep" at={66}>
          <text x={16 + W / 2} y="272" textAnchor="middle" fontSize="31" fontWeight="400" fill={SAGE} className="font-pen">
            always yours
          </text>
        </Pop>
      </Picture>
    </Story>
  );
}

/* ---------- Research: real, published results ---------- */

export function ModelsSlide() {
  const study = studies.find((s) => s.id === "vending")!;
  const max = Math.max(...study.rows.map((r) => r.end));
  return (
    <Story
      title="Which AI makes the most money?"
      line="Each got $500 and a pretend shop for a year. Here’s what they banked."
      href="/research"
      link="See the tests"
    >
      <div className="flex h-full flex-col justify-end">
        {/* A race: every bar moves at the same speed, so the winner is the one still going. */}
        <ol className="flex flex-1 flex-col gap-1.5 [--sum:5.5rem] sm:[--sum:7.5rem] lg:max-h-[34rem] lg:gap-2.5">
          {study.rows.map((r) => {
            const time = 3.2 * (r.end / max);
            return (
              <li key={r.model} className="relative flex min-h-[1.75rem] flex-1 items-center gap-2.5 sm:gap-4">
                <span
                  className="grow-x h-full shrink-0 rounded-r-md bg-black"
                  style={{ width: `calc((100% - var(--sum)) * ${r.end / max})`, transition: `transform ${time}s linear 0.4s` }}
                />
                <span className="absolute left-3 text-[0.9375rem] font-medium text-white sm:text-lg">{r.model}</span>
                <span
                  className="pop font-display text-lg font-semibold tabular-nums sm:text-2xl"
                  style={{ "--d": `${400 + time * 1000}ms` } as React.CSSProperties}
                >
                  ${r.end.toLocaleString("en-AU")}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-[0.8125rem] leading-snug text-black/70 sm:text-sm">
          A simulation by{" "}
          <a href={study.sources[0].href} className="link">
            Andon Labs
          </a>
          , not us. Two models that used a loophole are left out.
        </p>
      </div>
    </Story>
  );
}
