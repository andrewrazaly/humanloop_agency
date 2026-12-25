import { cn } from "@/lib/utils";

export type SceneName = "beach" | "gym" | "ute" | "kitchen" | "trail";

/** Flat backdrops for the pretend video ads. */
export function Scene({ name }: { name: SceneName }) {
  return (
    <svg aria-hidden viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      {name === "beach" && (
        <>
          <rect width="180" height="320" fill="#8fd0e6" />
          <circle cx="138" cy="92" r="24" fill="#ffe08a" />
          <rect y="150" width="180" height="70" fill="#1f86a8" />
          <path d="M0 176q22-9 45 0t45 0 45 0 45 0v44H0z" fill="#2f9dbf" />
          <path d="M0 214q45-14 90-3t90-5v114H0z" fill="#f0d6a4" />
          <path d="M18 268l52 14-5 18-52-14z" fill="#e4573d" />
        </>
      )}
      {name === "gym" && (
        <>
          <rect width="180" height="320" fill="#d9482b" />
          <rect y="250" width="180" height="70" fill="#5a1a10" />
          <path d="M52 132q38-56 76 0" fill="none" stroke="#2a0d08" strokeWidth="9" />
          <rect x="14" y="128" width="152" height="150" rx="34" fill="#2a0d08" />
          <rect x="14" y="150" width="152" height="6" fill="#d9482b" opacity=".6" />
        </>
      )}
      {name === "ute" && (
        <>
          <rect width="180" height="320" fill="#f2a33c" />
          <path d="M0 150l60-26 46 18 74-34v80H0z" fill="#a4421e" />
          <path d="M0 0h16L0 170zM180 0h-16l16 170z" fill="#26262b" />
          <path d="M0 186q90-22 180 0v134H0z" fill="#26262b" />
          <circle cx="24" cy="226" r="42" fill="none" stroke="#4b4b55" strokeWidth="11" />
          <ellipse cx="90" cy="276" rx="34" ry="11" fill="#0e0e11" />
        </>
      )}
      {name === "kitchen" && (
        <>
          <rect width="180" height="320" fill="#f3ead8" />
          <g stroke="#dccdb0" strokeWidth="2">
            <path d="M0 92h180M0 132h180M0 172h180M0 212h180M30 92v40M90 92v40M150 92v40M60 132v40M120 132v40M30 172v40M90 172v40M150 172v40" />
          </g>
          <path d="M126 232v-64q0-20 20-20t20 20v10" fill="none" stroke="#7b7f86" strokeWidth="9" strokeLinecap="round" />
          <rect y="238" width="180" height="82" fill="#33544a" />
          <rect y="230" width="180" height="14" fill="#fff" />
        </>
      )}
      {name === "trail" && (
        <>
          <rect width="180" height="320" fill="#f7c9b6" />
          <path d="M0 176l48-64 40 46 34-60 58 78v144H0z" fill="#7a6aa6" />
          <path d="M0 214q50-34 98-10t82-12v128H0z" fill="#3f6f4d" />
          <path d="M66 320q34-52 12-92 34 30 46 92z" fill="#d9b382" />
        </>
      )}
    </svg>
  );
}

/** The same bottle in every shot, which is the hard part of the real job. */
export function Bottle({ className, upsideDown }: { className?: string; upsideDown?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 160"
      className={cn("w-auto drop-shadow-[0_6px_10px_rgba(0,0,0,.35)]", upsideDown && "rotate-[168deg]", className)}
    >
      <rect x="19" y="2" width="22" height="20" rx="4" fill="#111" />
      <path d="M12 12q-9 18 7 22" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" />
      <path d="M16 24h28q12 8 12 24v98q0 12-12 12H16q-12 0-12-12V48q0-16 12-24z" fill="#f5f6f2" />
      <path d="M44 24q12 8 12 24v98q0 12-12 12h-6V24z" fill="#c9cec4" />
      <rect x="4" y="78" width="52" height="34" fill="#0EA5E9" />
      <path d="M17 95q6.5-9 13 0t13 0q-6.5-9-13 0t-13 0z" fill="none" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}
