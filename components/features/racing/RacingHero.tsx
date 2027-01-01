// Motorsport programme hero with an upcoming-race summary.
import Image from "next/image";
import Link from "next/link";
import type { RacingProgramme, RaceEvent } from "@/lib/racing/types";
import { NextRace } from "./NextRace";

export function RacingHero({ programme, events }: { programme: RacingProgramme; events: RaceEvent[] }) {
  return (
    <section className="relative bg-neutral-950 text-white overflow-hidden pt-[calc(var(--nav-h)+3rem)] pb-16 md:pb-24">
      <div className="absolute inset-0 pointer-events-none"><Image src="/media/curated/track/race-corner.webp" alt="" fill sizes="100vw" preload className="object-cover opacity-35" /><div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/60 to-neutral-950/20"/><div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/25"/></div>
      <div className="relative max-w-[1600px] mx-auto px-[var(--nav-inset)] grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-end gap-12">
        <div>
          <p className="font-mono uppercase text-xs tracking-widest text-accent-signal">{programme.name}</p>
          <h1 className="mt-6 font-medium text-[clamp(2.85rem,8.7vw,9rem)] tracking-[-0.075em] leading-[0.83]">Race<br/>programme.</h1>
          <p className="mt-7 max-w-[52ch] text-white/75 leading-relaxed text-lg">{programme.description}</p>
          {programme.demoMode && <p className="mt-4 font-mono text-xs text-white/60">Template preview · fictional schedule and results</p>}
          <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium"><Link href="#calendar" className="bg-accent-signal px-5 py-3 text-neutral-950 hover:bg-white transition-colors">Race calendar ↓</Link><Link href="#results" className="inline-flex items-center border-b border-white/50 py-3 hover:border-accent-signal">Race results ↓</Link></div>
        </div>
        <NextRace events={events} />
      </div>
    </section>
  );
}
