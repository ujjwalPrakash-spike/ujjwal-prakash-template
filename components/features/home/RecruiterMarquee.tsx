// A typographic ribbon of editorial disciplines rather than unrelated sponsor logos.
"use client";

import { useReducedMotion } from "framer-motion";

const DISCIPLINES = ["Race craft", "Aero", "Materials", "Photography", "Design", "Endurance"];

export function RecruiterMarquee() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="overflow-hidden border-y border-neutral-950/15 py-7">
      <div className={`flex items-center ${reduceMotion ? "w-full flex-wrap gap-y-3" : "w-max animate-marquee-left"}`} style={{ animationDuration: "34s" }}>
        {(reduceMotion ? DISCIPLINES : [...DISCIPLINES, ...DISCIPLINES]).map((discipline, index) => (
          <div aria-hidden={index >= DISCIPLINES.length || undefined} className="flex items-center gap-10 pl-10" key={`${discipline}-${index}`}>
            <span className="text-[clamp(2rem,5vw,5rem)] font-medium tracking-[-0.06em] text-neutral-950 whitespace-nowrap">{discipline}</span>
            <span className="w-3 h-3 bg-accent-signal rotate-45" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecruiterMarquee;
