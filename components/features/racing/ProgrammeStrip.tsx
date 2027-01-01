// Homepage gateway to the racing team's commercial pages.
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { RaceEvent } from "@/lib/racing/types";
import { GridCarShowcase } from "./GridCarShowcase";
import { NextRace } from "./NextRace";

const PROGRAMME_LINKS = [
  { label: "Race results", href: "/racing#results" },
  { label: "Drivers & cars", href: "/team" },
  { label: "Become a partner", href: "/partnerships" },
];

export function ProgrammeStrip({ events, demoMode }: { events: RaceEvent[]; demoMode: boolean }) {
  return (
    <section data-nav-surface="dark" aria-labelledby="programme-heading" className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-[1600px] px-[var(--nav-inset)] py-12 md:py-16">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4 md:mb-5">
          <h2 id="programme-heading" className="text-[clamp(2.8rem,6vw,6.5rem)] font-medium leading-none tracking-[-0.065em]">
            On the grid.
          </h2>
          {demoMode && <p className="font-mono text-xs text-white/55">Example race programme</p>}
        </div>

        {demoMode && <GridCarShowcase />}

        <NextRace events={events} compact />
        <div className="mt-8 grid border-t border-white/20 sm:grid-cols-3">
          {PROGRAMME_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between gap-4 border-b border-white/15 py-5 text-lg transition-colors hover:text-accent-signal sm:pr-6"
            >
              {label}<IconArrowUpRight size={21} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
