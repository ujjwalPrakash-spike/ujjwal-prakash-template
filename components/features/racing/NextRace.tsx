"use client";
// Live UTC countdown shared by homepage and race programme.
import { useEffect, useState } from "react";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { activeOrNextRace, countdownParts, raceDateRange, raceStartTime } from "@/lib/racing/dates";
import type { RaceEvent } from "@/lib/racing/types";

const UNITS = ["Days", "Hours", "Min", "Sec"];

export function NextRace({ events, compact = false }: { events: RaceEvent[]; compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const initial = window.requestAnimationFrame(() => setNow(Date.now()));
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => { window.cancelAnimationFrame(initial); window.clearInterval(interval); };
  }, []);
  const next = now === null ? events.find((event) => event.status === "scheduled") : activeOrNextRace(events, now);
  if (!next) return <div className="border-t border-white/20 pt-5"><p className="font-mono text-xs uppercase text-white/55">Next race</p><p className="mt-3 text-xl">No upcoming race announced.</p>{compact && <Link href="/racing#calendar" className="mt-3 inline-block text-accent-signal">View calendar</Link>}</div>;
  const active = now !== null && now >= Date.parse(next.start);
  const parts = now === null ? null : countdownParts(Date.parse(active ? next.end : next.start), now);
  return (
    <div className={`border-t border-white/20 pt-5 ${compact ? "grid md:grid-cols-[1fr_auto] items-center gap-6" : ""}`}>
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-accent-signal">{active ? "Scheduled race window" : "Next race"} · Round {next.round}</p>
        <h2 className="mt-3 text-[clamp(1.4rem,3vw,2.5rem)] leading-none tracking-tight font-medium">{next.name}</h2>
        <p className="mt-2 text-sm text-white/65">{next.venue} · {raceDateRange(next)} · {raceStartTime(next)}</p>
        {compact && <Link href="/racing#calendar" className="mt-4 inline-flex gap-2 items-center text-sm text-accent-signal hover:text-white">Race calendar <IconArrowUpRight size={16} /></Link>}
      </div>
      <div role="timer" aria-label={active ? "Time until scheduled race end" : "Time until scheduled race start"} className={`grid grid-cols-4 gap-3 sm:gap-6 ${compact ? "" : "mt-8"}`}>
        {UNITS.map((unit, index) => <div key={unit} className="min-w-0"><span className="block font-mono text-[clamp(1.5rem,3.4vw,3.2rem)] leading-none tracking-tight tabular-nums">{parts ? String(parts[index]).padStart(2, "0") : "—"}</span><span className="mt-2 block text-[10px] font-mono uppercase tracking-wider text-white/55">{unit}</span></div>)}
      </div>
    </div>
  );
}
