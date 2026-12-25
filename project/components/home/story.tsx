import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A card that explains itself with a moving picture: one headline, one line,
 * one little film. The film plays when its card lands, runs three times and
 * stops on its last frame. Without motion, that last frame is the picture.
 */
type StoryProps = {
  title: string;
  line: React.ReactNode;
  href: string;
  link: string;
  flip?: boolean;
  children: React.ReactNode;
};

export function Story({ title, line, href, link, flip, children }: StoryProps) {
  return (
    <div className="grid h-full grid-cols-1 grid-rows-[auto_1fr_auto] gap-y-3 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-10 lg:gap-y-5">
      <div className={cn("lg:self-end", flip ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5")}>
        <h2 className="title-2">{title}</h2>
        <p className="lede mt-2 max-w-md opacity-85 sm:mt-4">{line}</p>
      </div>
      <div
        className={cn(
          "relative min-h-[15rem] lg:row-span-2 lg:row-start-1",
          flip ? "lg:col-span-7 lg:col-start-1" : "lg:col-span-7 lg:col-start-6",
        )}
      >
        {children}
      </div>
      <Link
        href={href}
        className={cn(
          "group inline-flex min-h-[2.75rem] items-center gap-2 justify-self-start font-semibold sm:text-lg",
          flip ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5",
        )}
      >
        <span className="link">{link}</span>
        <ArrowRight aria-hidden className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export function Picture({ label, seconds, children }: { label: string; seconds: number; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label={label}
      className="absolute inset-0 h-full w-full overflow-visible"
      style={{ "--D": `${seconds}s` } as React.CSSProperties}
      fontWeight="600"
    >
      {children}
    </svg>
  );
}

const css = (text: string) =>
  Object.fromEntries(
    text
      .split(";")
      .filter(Boolean)
      .map((rule) => {
        const i = rule.indexOf(":");
        return [rule.slice(0, i).replace(/-(\w)/g, (_, c) => c.toUpperCase()), rule.slice(i + 1)];
      }),
  ) as React.CSSProperties;

type Stop = [at: number, css: string, ease?: string];
type TrackProps = {
  id: string;
  as?: "g" | "div" | "span";
  /** Percent of the film, and how things look then. The last one is also how it looks when nothing moves. */
  stops: Stop[];
  origin?: string;
  className?: string;
  children?: React.ReactNode;
};

/** Every film opens by winding back from its last frame, so it can loop without a jump. */
export function Track({ id, as: Tag = "g", stops, origin, className, children }: TrackProps) {
  const last = stops[stops.length - 1][1];
  const frames = stops.map(([at, look, ease]) => `${at}%{${look}${ease ? `;animation-timing-function:${ease}` : ""}}`).join("");
  return (
    <Tag
      className={cn("film", className)}
      style={
        { ...css(last), animationName: id, ...(origin ? { transformBox: "view-box", transformOrigin: origin } : {}) } as React.CSSProperties
      }
    >
      <style dangerouslySetInnerHTML={{ __html: `@keyframes ${id}{0%{${last}}${frames}100%{${last}}}` }} />
      {children}
    </Tag>
  );
}

const soft = "cubic-bezier(.2,.8,.2,1)";
const bounce = "cubic-bezier(.3,1.5,.5,1)";

type MoveProps = Omit<TrackProps, "stops"> & { at: number; lasts: number; from: string; to?: string; ease?: string };

/** One thing changing once: from here, to there. */
export function Move({ at, lasts, from, to = "transform:none;opacity:1", ease = soft, ...rest }: MoveProps) {
  return (
    <Track
      {...rest}
      stops={[
        [4, from],
        [at, from, ease],
        [at + lasts, to],
      ]}
    />
  );
}

export function Pop(props: Omit<MoveProps, "from" | "lasts">) {
  return <Move lasts={5} from="transform:scale(.3);opacity:0" ease={bounce} {...props} />;
}

/** The agent is always this black disc. */
export function Agent({ x, y, r, onInk }: { x: number; y: number; r: number; onInk?: boolean }) {
  return (
    <g transform={`translate(${x - r} ${y - r}) scale(${r / 50})`} fill="none" strokeWidth="6" strokeLinecap="round">
      <circle cx="50" cy="50" r="50" fill="#000" stroke={onInk ? "#fff" : "none"} strokeWidth="4" />
      <path d="M50 50c-8-11-14-15-20-15a15 15 0 0 0 0 30c6 0 12-4 20-15" stroke="#fff" />
      <path d="M50 50c8 11 14 15 20 15a15 15 0 0 0 0-30c-6 0-12 4-20 15" stroke="#c3d2a8" />
    </g>
  );
}
