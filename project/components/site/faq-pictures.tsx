import type { FaqPictureId } from "@/lib/faqs";
import { cn } from "@/lib/utils";
import { PenRing, PenStrike } from "./pen";

const pictures: Record<FaqPictureId, () => React.JSX.Element> = {
  wait: Wait,
  rule: Rule,
  tools: Tools,
  chat: Chat,
  small: Small,
  data: Data,
  names: Names,
};

/** One drawing per question. Black is the agent, sage is the person. The answer beside it says the same in words. */
export function FaqPicture({ id }: { id: FaqPictureId }) {
  const Picture = pictures[id];
  return (
    <div aria-hidden className="absolute inset-0">
      <Picture />
    </div>
  );
}

/** Messages queue behind a person holding up a sign. */
function Wait() {
  const letter = (x: number, className?: string) => (
    <g transform={`translate(${x} 208)`} className={className}>
      <rect width="104" height="72" rx="8" />
      <path d="M8 10l44 34 44-34" fill="none" stroke="#f2f3ec" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <path d="M0 290h640" stroke="#000" strokeWidth="4" />
      {letter(-34)}
      {letter(88)}
      {letter(210)}
      <path d="M392 150v140" stroke="#000" strokeWidth="10" />
      <circle cx="392" cy="116" r="84" fill="#c3d2a8" stroke="#000" strokeWidth="4" />
      <text x="392" y="133" textAnchor="middle" className="font-pen" fontSize="52">
        not yet
      </text>
      <g transform="translate(508 208)" fill="none" stroke="#000" strokeWidth="3" strokeDasharray="8 8" opacity=".55">
        <rect width="104" height="72" rx="8" />
        <path d="M8 10l44 34 44-34" />
      </g>
    </svg>
  );
}

/** A draft crossed out, the reason, and the rule it becomes. */
function Rule() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-5 sm:gap-4 sm:px-10 lg:gap-7 lg:px-12">
      <p className="relative w-fit rounded-2xl rounded-bl-sm border-2 border-black px-4 py-2 text-lg sm:px-5 sm:py-3 sm:text-2xl lg:text-[1.75rem]">
        Dear Ms P. Sharma,
        <PenStrike className="absolute inset-0 h-full w-full" />
      </p>
      <p className="w-fit -rotate-2 self-end rounded-md bg-sage px-5 py-2.5 font-pen text-[1.75rem] leading-none shadow-[0_10px_24px_rgb(0_0_0/0.18)] sm:text-[2.75rem]">
        first names, please
      </p>
      <p className="rounded-2xl bg-black px-4 py-3 font-mono text-[0.875rem] leading-snug text-white sm:text-lg lg:px-7 lg:py-5">
        <span className="text-white/65">New rule</span>
        <br />
        Always greet people by first name
      </p>
    </div>
  );
}

const left = ["Google Ads", "Microsoft Ads", "Facebook", "LinkedIn", "HubSpot", "Mailchimp"];
const right = ["Gmail", "Outlook", "Shopify", "WordPress", "ActiveCampaign", "Yours?"];

/** Every tool on its own lead, plugged into one agent. */
function Tools() {
  const y = (i: number) => 30 + i * 60;
  const tag = "flex flex-1 items-center text-[0.8125rem] font-semibold sm:text-lg";
  return (
    <div className="flex h-full px-4 py-5 sm:px-8 lg:px-10 lg:py-9">
      <div className="flex flex-col">
        {left.map((t) => (
          <span key={t} className={cn(tag, "justify-end")}>
            <span className="rounded-lg bg-white px-2.5 py-1.5 shadow-[0_1px_4px_rgb(0_0_0/0.18)] sm:px-4 sm:py-2">{t}</span>
          </span>
        ))}
      </div>
      <div className="relative min-w-0 flex-1">
        <svg viewBox="0 0 200 360" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
          {left.map((t, i) => (
            <path key={t} d={`M0 ${y(i)}C70 ${y(i)} 40 180 100 180`} stroke="#000" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          ))}
          {right.map((t, i) => (
            <path
              key={t}
              d={`M200 ${y(i)}C130 ${y(i)} 160 180 100 180`}
              stroke="#000"
              strokeWidth="2.5"
              strokeDasharray={i === 5 ? "7 6" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <svg
          viewBox="0 0 100 100"
          className="absolute left-1/2 top-1/2 w-[4.25rem] -translate-x-1/2 -translate-y-1/2 sm:w-28"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <circle cx="50" cy="50" r="50" fill="#000" />
          <path d="M50 50c-8-11-14-15-20-15a15 15 0 0 0 0 30c6 0 12-4 20-15" stroke="#fff" />
          <path d="M50 50c8 11 14 15 20 15a15 15 0 0 0 0-30c-6 0-12 4-20 15" stroke="#c3d2a8" />
        </svg>
      </div>
      <div className="flex flex-col">
        {right.map((t, i) => (
          <span key={t} className={tag}>
            <span
              className={cn(
                "rounded-lg px-2.5 py-1.5 sm:px-4 sm:py-2",
                i === 5 ? "border-2 border-dashed border-black bg-sage" : "bg-white shadow-[0_1px_4px_rgb(0_0_0/0.18)]",
              )}
            >
              {t}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The only thing you need to know: how you do it now. */
function Chat() {
  const bubble = "w-fit max-w-[85%] rounded-3xl px-4 py-2.5 leading-snug sm:px-7 sm:py-4 sm:text-2xl lg:text-[1.625rem]";
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-5 sm:gap-4 sm:px-10 lg:px-12">
      <p className={cn(bubble, "rounded-bl-md bg-black text-white")}>How do you do it now?</p>
      <p className={cn(bubble, "self-end rounded-br-md bg-sage")}>I copy it off the email into the spreadsheet</p>
      <p className={cn(bubble, "rounded-bl-md bg-black text-white")}>And if it’s a repeat customer?</p>
      <p className={cn(bubble, "self-end rounded-br-md bg-sage")}>Then I skip the first bit</p>
    </div>
  );
}

/** All the jobs in a week, and the one to start with. */
function Small() {
  return (
    <div className="flex h-full items-center px-5 sm:px-10 lg:px-12">
      <div className="grid w-full grid-cols-7 gap-1.5 sm:gap-3">
        {Array.from({ length: 28 }, (_, i) =>
          i === 16 ? (
            <span key={i} className="relative z-10 aspect-[4/3]">
              <span className="absolute inset-0 rounded-md bg-sage sm:rounded-lg" />
              <PenRing className="absolute -inset-[35%] h-[170%] w-[170%]" />
              <span className="absolute left-[calc(100%+1.1rem)] top-1/2 -translate-y-1/2 whitespace-nowrap bg-paper px-2 font-pen text-[1.75rem] leading-none sm:left-[calc(100%+2rem)] sm:text-[2.75rem]">
                just this one
              </span>
            </span>
          ) : (
            <span key={i} className="aspect-[4/3] rounded-md bg-black/10 sm:rounded-lg" />
          ),
        )}
      </div>
    </div>
  );
}

/** Two boxes, and what's in each. */
function Data() {
  const box = (name: string, files: string[], yours: boolean) => (
    <div className={yours ? "w-[56%]" : "w-[38%]"}>
      <div className="px-2">
        {files.map((f, i) => (
          <span
            key={f}
            className="relative -mb-2 block rounded-t-lg border border-black/10 bg-white px-3 pb-4 pt-2 text-sm font-semibold shadow-[0_-2px_5px_rgb(0_0_0/0.12)] sm:px-4 sm:text-lg"
            style={{ zIndex: i }}
          >
            {f}
          </span>
        ))}
      </div>
      <div
        className={cn("relative z-10 rounded-b-2xl rounded-t-md px-4 pb-4 pt-3 sm:pb-6 sm:pt-4", yours ? "bg-sage" : "bg-black text-white")}
      >
        <span className={cn("mx-auto block h-3 w-12 rounded-full sm:h-4 sm:w-16", yours ? "bg-black/70" : "bg-white/25")} />
        <span className="mt-4 block font-display text-2xl font-semibold leading-none tracking-tight sm:mt-8 sm:text-4xl">{name}</span>
      </div>
    </div>
  );
  return (
    <div className="flex h-full items-end justify-between px-5 pb-5 sm:px-10 sm:pb-8 lg:px-12 lg:pb-10">
      {box("Yours", ["Customers", "Messages", "Files", "Accounts"], true)}
      {box("Ours", ["Software", "Methods"], false)}
    </div>
  );
}

/** Two companies, two names. */
function Names() {
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-5 sm:gap-5 sm:px-10 lg:px-12">
      <p className="w-fit rounded-2xl border-2 border-dashed border-black/50 px-5 py-3 text-black/65 sm:px-7 sm:py-5">
        <span className="block font-display text-2xl font-semibold tracking-tight sm:text-4xl">humanloop.com</span>
        <span className="mt-1 block text-base sm:text-lg">Someone else</span>
      </p>
      <span className="ml-[42%] font-display text-4xl font-semibold leading-none sm:text-7xl">≠</span>
      <p className="w-fit self-end rounded-2xl bg-black px-5 py-3 text-white sm:px-7 sm:py-5">
        <span className="block font-display text-2xl font-semibold tracking-tight sm:text-4xl">
          humanloop.com<span className="text-sage">.au</span>
        </span>
        <span className="mt-1 block text-base text-white/80 sm:text-lg">Us, in Brisbane</span>
      </p>
    </div>
  );
}
