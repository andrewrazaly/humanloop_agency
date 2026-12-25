"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * One continuous line, after the logo. White half: the agent. Sage half: you.
 * The dot carries a job around it.
 */
const PATH =
  "M600 200C520 90 400 40 270 40C140 40 40 110 40 200C40 290 140 360 270 360C400 360 520 310 600 200C680 90 800 40 930 40C1060 40 1160 110 1160 200C1160 290 1060 360 930 360C800 360 680 310 600 200Z";
const LEFT = "M600 200C520 90 400 40 270 40C140 40 40 110 40 200C40 290 140 360 270 360C400 360 520 310 600 200";
const RIGHT = "M600 200C680 90 800 40 930 40C1060 40 1160 110 1160 200C1160 290 1060 360 930 360C800 360 680 310 600 200";

export function Loop({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 1200 400" className={className} role="img" aria-label="A loop: the agent does the work on one side, you decide on the other, and the job goes round again.">
      <path d={LEFT} fill="none" stroke="#fff" strokeWidth="3" />
      <path d={RIGHT} fill="none" stroke="#C3D2A8" strokeWidth="3" />
      <g className="font-display" fontWeight="600" fontSize="44" textAnchor="middle" letterSpacing="-1">
        <text x="285" y="215" fill="#fff">
          The agent works
        </text>
        <text x="915" y="215" fill="#C3D2A8">
          You decide
        </text>
      </g>
      {!reduce && visible && (
        <circle r="9" fill="#0EA5E9" stroke="#fff" strokeWidth="2.5">
          <animateMotion dur="9s" repeatCount="indefinite" path={PATH} />
        </circle>
      )}
    </svg>
  );
}
