// An interactive frame-by-frame archive that reveals details in three real photographs.
"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { IconArrowUpRight, IconFocus2, IconPlayerPlay } from "@tabler/icons-react";
import type { FrameStudy } from "@/lib/home/frame-studies";
import { FrameStudyMedia } from "./FrameStudyMedia";

export function FrameDossier({ studies }: { studies: FrameStudy[] }) {
  const [active, setActive] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const [showFilm, setShowFilm] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const study = studies[active];
  const select = (index: number) => {
    setActive(index);
    setFocus(null);
    setShowFilm(false);
  };
  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | undefined;
    if (event.key === "ArrowRight") next = (index + 1) % studies.length;
    if (event.key === "ArrowLeft") next = (index + studies.length - 1) % studies.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = studies.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="frame-study" data-nav-surface="light" aria-labelledby="frame-title" className="bg-paper text-neutral-950 scroll-mt-[var(--nav-h)] py-[clamp(3.5rem,8vw,8rem)]">
      <div className="mx-auto max-w-[1600px] px-[var(--nav-inset)]">
        <div className="grid lg:grid-cols-[1.3fr_.7fr] items-end gap-5 lg:gap-14 mb-10">
          <h2 id="frame-title" className="text-[clamp(3.6rem,8.3vw,9rem)] leading-[.83] tracking-[-.075em] font-medium">Look<br className="hidden sm:block" /> closer.</h2>
          <p className="max-w-[38ch] text-lg lg:text-xl leading-snug text-neutral-950/70">A frame dossier of motorsport. Select a subject, then isolate a detail to see what goes into the next lap.</p>
        </div>
        <div role="tablist" aria-label="Frame study subjects" className="grid grid-cols-3 border-y border-neutral-950/30">
          {studies.map((item, index) => (
            <button type="button" key={item.id} ref={(element) => { tabRefs.current[index] = element; }} id={`frame-tab-${item.id}`} role="tab" aria-selected={index === active} aria-controls="frame-panel" tabIndex={index === active ? 0 : -1} onClick={() => select(index)} onKeyDown={(event) => handleTabKey(event, index)} className={`group flex justify-between items-center gap-2 text-left py-4 px-3 sm:px-5 border-r last:border-r-0 border-neutral-950/30 cursor-pointer transition-colors ${index === active ? "bg-neutral-950 text-accent-signal" : "hover:bg-neutral-950/5"}`}>
              <span className="font-medium text-base sm:text-2xl tracking-tight">{item.title}</span><span className="font-mono text-xs hidden sm:block">{String(index + 1).padStart(2,"0")}</span>
            </button>
          ))}
        </div>
        <div id="frame-panel" role="tabpanel" aria-labelledby={`frame-tab-${study.id}`} className="grid lg:grid-cols-[1.65fr_1fr] bg-[#10110f] text-white">
          <div className="relative">
            <FrameStudyMedia key={study.id} study={study} origin={focus === null ? undefined : study.observations[focus].origin} showFilm={showFilm} />
          </div>
          <div className="flex flex-col px-5 py-5 sm:p-8 lg:p-[clamp(1.5rem,3.3vw,3.6rem)]">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/25">
              <h3 className="font-mono text-xs uppercase tracking-wider text-white/60">{study.title} / Details</h3>
              <button type="button" onClick={() => { setFocus(null); setShowFilm(false); }} className="flex items-center gap-2 text-xs font-mono uppercase hover:text-accent-signal cursor-pointer" aria-pressed={focus === null && !showFilm}><IconFocus2 size={18} /> Full frame</button>
            </div>
            {study.observations.map((item, index) => (
              <button type="button" key={item.title} aria-pressed={focus === index && !showFilm} onClick={() => { setShowFilm(false); setFocus(focus === index ? null : index); }} className={`group flex flex-col text-left py-5 border-b border-white/20 transition-colors cursor-pointer ${focus === index && !showFilm ? "text-accent-signal" : "text-white hover:text-accent-signal"}`}>
                <span className="flex justify-between items-center gap-3 text-xl sm:text-2xl font-medium tracking-tight">{item.title}<span className="font-mono text-base shrink-0">{focus === index && !showFilm ? "−" : "+"}</span></span>
                <span className="mt-2 text-sm sm:text-base leading-snug text-white/70">{item.description}</span>
              </button>
            ))}
            {study.video && <button type="button" onClick={() => { setFocus(null); setShowFilm(!showFilm); }} aria-pressed={showFilm} className="inline-flex items-center gap-2 text-sm mt-5 text-accent-signal cursor-pointer hover:text-white"><IconPlayerPlay size={17} /> {showFilm ? "Return to photograph" : "Watch related footage"}</button>}
            <Link href={study.href} className="mt-auto pt-8 flex justify-between items-center gap-4 text-accent-signal font-medium hover:text-white">Read the related story <IconArrowUpRight size={20} stroke={1.5} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
