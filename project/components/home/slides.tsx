import { studies } from "@/lib/research";
import { cn } from "@/lib/utils";
import { Bottle, Scene, type SceneName } from "./scenes";
import { Agent, Move, Picture, Pop, Story, Track } from "./story";

/** Everything pictured on these cards is a made-up example, except the research chart. */

const SAGE = "#c3d2a8";
const PAPER = "#f2f3ec";
const WATER = "#5bb4dc";
const GOLD = "#f2c14e";

/** A word or two in a speech bubble. */
function Bubble({ x, y, w, text, you }: { x: number; y: number; w: number; text: string; you?: boolean }) {
  return (
    <>
      <rect x={x} y={y} width={w} height="36" rx="18" fill={you ? SAGE : "#000"} stroke="#000" strokeWidth={you ? 3 : 0} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fill={you ? "#000" : "#fff"}>
        {text}
      </text>
    </>
  );
}

/* ---------- The phone: a burst pipe, start to finish ---------- */

export function PhoneSlide() {
  return (
    <Story
      title="9:40pm. Burst pipe. Someone picks up."
      line="The AI answers, gets the water off and wakes your plumber."
      href="/services/ai-voice-receptionist"
      link="AI voice receptionist"
    >
      <Picture
        seconds={9}
        label="Water pours through a ceiling. The person inside rings for help. The agent answers and tells them to turn the tap off. The water stops, and the plumber’s van pulls up."
      >
        <path d="M42 20a25 25 0 1 0 14 42 21 21 0 0 1-14-42z" />
        <rect x="28" y="206" width="216" height="166" fill="#fff" />
        {/* Water, until the tap is turned */}
        <Move id="ph-pour" at={44} lasts={3} from="opacity:1" to="opacity:0">
          {[52, 66, 80, 94].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="208"
              width="7"
              height="24"
              rx="3.5"
              fill={WATER}
              className="film-drip"
              style={{ animationDelay: `${i * -0.17}s` }}
            />
          ))}
        </Move>
        {/* The caller */}
        <g stroke="#000" strokeWidth="4" fill={SAGE}>
          <rect x="128" y="294" width="46" height="78" rx="20" />
          <circle cx="151" cy="272" r="18" />
          <rect x="166" y="256" width="10" height="26" rx="4" fill="#000" stroke="none" transform="rotate(14 171 269)" />
        </g>
        <Track
          id="ph-flood"
          origin="0px 370px"
          stops={[
            [4, "transform:scaleY(.06)"],
            [44, "transform:scaleY(1)"],
            [48, "transform:scaleY(1)", "ease-in-out"],
            [74, "transform:scaleY(.1)"],
          ]}
        >
          <rect x="30" y="312" width="212" height="58" fill={WATER} opacity=".85" />
        </Track>
        <path d="M0 372h400M28 160v212M244 160v212M28 206h216" fill="none" stroke="#000" strokeWidth="6" />
        <path d="M8 178L136 84l128 94" fill="none" stroke="#000" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <Track
          id="ph-help"
          stops={[
            [4, "transform:scale(.3);opacity:0"],
            [8, "transform:scale(1.2);opacity:1"],
            [11, "transform:none;opacity:1"],
            [18, "transform:none;opacity:1"],
            [20, "transform:none;opacity:0"],
          ]}
        >
          <text x="182" y="246" fontSize="21" fontWeight="700">
            Help!
          </text>
        </Track>
        {/* The agent */}
        <Move id="ph-line" at={18} lasts={5} from="opacity:0" to="opacity:1">
          <path d="M182 258C196 170 226 84 286 64" fill="none" stroke="#000" strokeWidth="4" strokeDasharray="1 10" strokeLinecap="round" />
        </Move>
        <Pop id="ph-agent" at={20}>
          <Agent x={328} y={56} r={38} />
        </Pop>
        <Pop id="ph-say" at={29}>
          <Bubble x={262} y={106} w={138} text="Turn the tap off" />
        </Pop>
        {/* The tap by the front door */}
        <path d="M246 318h24v14" fill="none" stroke="#000" strokeWidth="7" strokeLinejoin="round" />
        <Move
          id="ph-tap"
          at={36}
          lasts={9}
          from="transform:rotate(0deg)"
          to="transform:rotate(270deg)"
          origin="270px 300px"
          ease="ease-in-out"
        >
          <circle cx="270" cy="300" r="15" fill={PAPER} stroke="#000" strokeWidth="5" />
          <path d="M270 285v30M255 300h30" stroke="#000" strokeWidth="5" />
        </Move>
        {/* The plumber */}
        <Pop id="ph-reply" at={52}>
          <Bubble x={284} y={222} w={116} text="On my way" you />
        </Pop>
        <Move id="ph-van" at={58} lasts={16} from="transform:translateX(200px);opacity:0" ease="cubic-bezier(.2,.7,.3,1)">
          <g stroke="#000" strokeWidth="4" fill={SAGE} strokeLinejoin="round">
            <path d="M298 352v-28l14-26h22v54z" />
            <path d="M307 322l8-15h12v15z" fill="#fff" strokeWidth="3" />
            <rect x="334" y="280" width="64" height="72" rx="6" />
            <circle cx="318" cy="354" r="15" fill="#000" />
            <circle cx="376" cy="354" r="15" fill="#000" />
          </g>
          <circle cx="318" cy="354" r="5" fill={PAPER} />
          <circle cx="376" cy="354" r="5" fill={PAPER} />
        </Move>
      </Picture>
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

/* ---------- Ads: a leaky bucket ---------- */

const leaks = [
  { who: "Job hunters", x: 121, y: 250, tag: 0, side: -1, at: 36 },
  { who: "DIYers", x: 282, y: 226, tag: 318, side: 1, at: 44 },
  { who: "Students", x: 271, y: 314, tag: 318, side: 1, at: 52 },
];

function Coin({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={GOLD} stroke="#000" strokeWidth="3" />
      <path d={`M${x} ${y - r * 0.5}v${r}`} stroke="#000" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

export function AdsSlide() {
  return (
    <Story
      title="Stop paying for the wrong clicks."
      line="The AI finds the leaks. You say which ones to plug."
      href="/services/ai-search-ads"
      link="Search ads"
      flip
    >
      <Picture
        seconds={9}
        label="Your ad money pours into a bucket with three holes: job hunters, DIYers and students. One at a time the holes are plugged, and the bucket fills up."
      >
        <clipPath id="bucket">
          <path d="M110 168h180l-24 190H134z" />
        </clipPath>
        <text x="200" y="22" textAnchor="middle" fontSize="18">
          Your ad money
        </text>
        {[176, 204, 230].map((x, i) => (
          <g key={x} className="film-coin" style={{ animationDelay: `${i * -0.37}s` }}>
            <Coin x={x} y={52} />
          </g>
        ))}
        <path d="M110 168h180l-24 190H134z" fill="#fff" />
        <g clipPath="url(#bucket)">
          <Track
            id="ad-level"
            stops={[
              [4, "transform:translateY(126px)"],
              [40, "transform:translateY(126px)", "ease-in-out"],
              [84, "transform:none"],
            ]}
          >
            {Array.from({ length: 56 }, (_, n) => (
              <Coin key={n} x={112 + (n % 8) * 27 - (Math.floor(n / 8) % 2) * 13} y={196 + Math.floor(n / 8) * 24} />
            ))}
          </Track>
        </g>
        <path d="M110 168h180l-24 190H134z" fill="none" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
        <path d="M100 168h200" stroke="#000" strokeWidth="12" strokeLinecap="round" />
        <path d="M0 384h400" stroke="#000" strokeWidth="4" />
        {leaks.map((l, i) => (
          <g key={l.who}>
            <Move id={`ad-leak${i}`} at={l.at} lasts={1} from="opacity:1" to="opacity:0">
              <circle cx={l.x} cy={l.y} r="11" />
              {[0, 1, 2].map((n) => (
                <g
                  key={n}
                  className="film-out"
                  style={{ "--x": `${l.side * 26}px`, animationDelay: `${n * -0.33 - i * 0.1}s` } as React.CSSProperties}
                >
                  <g
                    className="film-fall"
                    style={{ "--y": `${366 - l.y}px`, animationDelay: `${n * -0.33 - i * 0.1}s` } as React.CSSProperties}
                  >
                    <Coin x={l.x} y={l.y} r={11} />
                  </g>
                </g>
              ))}
            </Move>
            <Move id={`ad-tag${i}`} at={l.at} lasts={4} from="opacity:1" to="opacity:.4">
              <rect x={l.tag} y={l.y - 62} width={l.side < 0 ? 96 : 82} height="32" rx="16" />
              <text x={l.tag + (l.side < 0 ? 48 : 41)} y={l.y - 41} textAnchor="middle" fontSize="15" fill="#fff">
                {l.who}
              </text>
            </Move>
            <Pop id={`ad-plug${i}`} at={l.at}>
              <circle cx={l.x} cy={l.y} r="19" fill={SAGE} stroke="#000" strokeWidth="4" />
              <path
                d={`M${l.x - 8} ${l.y + 1}l6 6 11-13`}
                fill="none"
                stroke="#000"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Pop>
          </g>
        ))}
      </Picture>
    </Story>
  );
}

/* ---------- Admin: one yes, and the dominoes go ---------- */

const T = 24; // domino thickness
const GAP = 56;
const LEAN = 64.6; // where each one comes to rest on the next: acos(T / GAP)

export function AdminSlide() {
  return (
    <Story
      title="They say yes. The paperwork does itself."
      line="The job’s booked, the crew’s told and the invoice is waiting for your OK."
      href="/services/workflow-automation"
      link="Workflow automation"
    >
      <Picture
        seconds={8}
        label="A customer’s yes tips the first of four dominoes. As they fall the job is booked, the crew is told and the invoice is drafted. You check the invoice."
      >
        <path d="M0 352h400" stroke="#fff" strokeWidth="4" />
        <Move id="dm-yes" at={7} lasts={7} from="transform:translateX(-90px);opacity:0" ease="cubic-bezier(.5,0,.9,.6)">
          <circle cx="34" cy="238" r="32" fill={SAGE} />
          <text x="34" y="245" textAnchor="middle" fontSize="20" fontWeight="700" fill="#000">
            Yes!
          </text>
        </Move>
        {[0, 1, 2, 3].map((i) => {
          const x = 68 + i * GAP;
          return (
            <Move
              key={i}
              id={`dm-${i}`}
              at={14 + i * 5}
              lasts={7}
              from="transform:rotate(0deg)"
              to={`transform:rotate(${LEAN}deg)`}
              origin={`${x + T}px 350px`}
              ease="cubic-bezier(.6,0,.9,.6)"
            >
              <rect x={x} y="214" width={T} height="136" rx="5" fill="#fff" stroke="#161714" strokeWidth="2" />
              <path d={`M${x + 5} 282h${T - 10}`} stroke="#161714" strokeWidth="3" />
              {Array.from({ length: i + 1 }, (_, n) => (
                <circle key={n} cx={x + T / 2} cy={236 + n * 11} r="3.5" fill="#161714" />
              ))}
            </Move>
          );
        })}
        {/* The bell at the end of the line */}
        <path d="M292 350a24 22 0 0 1 48 0z" fill="#fff" />
        <Pop id="dm-ding" at={37}>
          <path d="M350 326l12-9M356 340l15-3M338 316l6-13" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </Pop>
        {[
          { x: 66, text: "Job booked", at: 24 },
          { x: 200, text: "Crew told", at: 31 },
          { x: 334, text: "Invoice", at: 39 },
        ].map((b, i) => (
          <Pop key={b.text} id={`dm-b${i}`} at={b.at}>
            <rect x={b.x - 42} y="24" width="84" height="84" rx="18" fill="#000" stroke="#fff" strokeWidth="3" />
            <g transform={`translate(${b.x} 66)`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              {i === 0 && <path d="M-20-14h40v34h-40zM-20-3h40M-10-21v10M10-21v10M-8 9l5 5 11-11" />}
              {i === 1 && <path d="M-24 14h48M-18 14v-6a18 18 0 0 1 36 0v6M-6-9v10M6-9v10" />}
              {i === 2 && <path d="M-16-22h32v44l-8-6-8 6-8-6-8 6zM-7-9h14M-7 2h14" />}
            </g>
            <text x={b.x} y="134" textAnchor="middle" fontSize="17" fill="#fff">
              {b.text}
            </text>
          </Pop>
        ))}
        <Pop id="dm-check" at={56}>
          <circle cx="376" cy="28" r="22" fill={SAGE} stroke="#161714" strokeWidth="4" />
          <path d="M366 28l7 8 13-16" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </Pop>
        <Pop id="dm-you" at={52}>
          <text x="334" y="170" textAnchor="middle" fontSize="30" fontWeight="400" fill={SAGE} className="font-pen">
            you check it
          </text>
        </Pop>
      </Picture>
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
