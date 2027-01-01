"use client";
// Season selector for the race schedule and results archive.
import { useState } from "react";
import type { RaceEvent } from "@/lib/racing/types";
import { raceSeason } from "@/lib/racing/dates";
import { RaceEventCard } from "./RaceEventCard";
import { ResultTable } from "./ResultTable";

export function RaceProgramme({ events, demoMode }: { events: RaceEvent[]; demoMode: boolean }) {
  const [season, setSeason] = useState("all");
  const seasons = [...new Set(events.map(raceSeason))].sort().reverse();
  const visible = events.filter((event) => season === "all" || raceSeason(event) === season);
  const completed = visible.filter((event) => event.status === "completed").reverse();
  return (
    <>
      <section id="calendar" className="bg-paper text-neutral-950 scroll-mt-[var(--nav-h)]">
        <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)] py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-neutral-950/15 pb-7">
            <div><h2 className="text-[clamp(3rem,7vw,6.5rem)] leading-none tracking-[-0.07em] font-medium">Race calendar.</h2><p className="mt-2 text-neutral-600">{demoMode ? "Illustrative race dates; not an official championship schedule." : "Fixture dates and race weekend information."}</p></div>
            <label className="flex items-center gap-3 text-sm font-mono uppercase">Season <select value={season} onChange={(event) => setSeason(event.target.value)} className="bg-transparent border border-neutral-950/25 px-4 py-3 text-sm font-sans normal-case rounded-sm"><option value="all">All seasons</option>{seasons.map((year) => <option key={year} value={year}>{year}</option>)}</select></label>
          </div>
          <div aria-live="polite" className="sr-only">{visible.length} events, {completed.length} completed</div>
          {visible.length ? visible.map((event) => <RaceEventCard key={event.id} event={event}/>) : <p className="py-10 text-neutral-600">No races published for this season.</p>}
        </div>
      </section>
      <section id="results" className="bg-neutral-950 text-white scroll-mt-[var(--nav-h)]">
        <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)] py-16 md:py-24">
          <div className="flex justify-between items-end flex-wrap gap-5 mb-10"><div><h2 className="text-[clamp(3rem,7vw,6.5rem)] leading-none tracking-[-0.07em] font-medium">Race results.</h2><p className="mt-3 text-white/60">{demoMode ? "Example classifications for demonstration only." : "Published classifications for completed races."}</p></div><p className="text-sm font-mono text-white/60">{season === "all" ? "All seasons" : season} · {completed.length} completed</p></div>
          {completed.length ? completed.map((event) => <ResultTable key={event.id} event={event}/>) : <p className="border-t border-white/20 pt-8 text-white/60">No completed race results published for this season.</p>}
        </div>
      </section>
    </>
  );
}
