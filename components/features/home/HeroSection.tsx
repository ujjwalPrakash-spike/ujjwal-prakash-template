// One editorial masthead with a selectable, pausable four-shot media sequence.
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IconArrowRight, IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import type { HeroScene } from "@/lib/site/constants";
import { HeroContent } from "./HeroContent";
import { HeroSceneMedia } from "./HeroSceneMedia";

export function HeroSection({ scenes }: { scenes: readonly HeroScene[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const scene = scenes[activeIndex];
  const next = () => setActiveIndex((index) => (index + 1) % scenes.length);

  return (
    <section data-nav-surface="dark" data-paused={paused ? "true" : "false"} className="hero-cinematic relative isolate overflow-hidden bg-[#10110f] text-white">
      <div className="relative mx-auto max-w-[1600px] min-h-[max(720px,100svh)] px-[var(--nav-inset)] pt-[calc(var(--nav-h)+24px)] pb-6 flex flex-col justify-between">
        <div className="hero-film relative lg:absolute lg:top-[calc(var(--nav-h)+24px)] lg:bottom-20 lg:right-[var(--nav-inset)] lg:left-[28%] aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto overflow-hidden bg-neutral-800">
          <AnimatePresence initial={false}>
            <motion.div key={scene.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7 }} className="absolute inset-0">
              <HeroSceneMedia scene={scene} paused={paused} reduceMotion={Boolean(reduceMotion)} eager={activeIndex === 0} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-linear-to-r from-black/45 via-transparent to-transparent pointer-events-none hidden lg:block" />
          <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-black/70 px-3 py-2 font-mono text-[10px] uppercase tracking-wider">{scene.video && !reduceMotion ? "Film study" : "Photographic study"}</span>
        </div>
        <div className="relative mt-6 sm:mt-8 lg:mt-0 lg:flex-1 lg:flex lg:items-center pb-8 lg:pb-4">
          <HeroContent />
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-4">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <span className="font-mono text-xs text-accent-signal tabular-nums">{String(activeIndex+1).padStart(2,"0")} / {String(scenes.length).padStart(2,"0")}</span>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-white/80">{scene.label}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-label="Select a shot">
              {scenes.map((item, index) => (
                <button type="button" key={item.id} onClick={() => setActiveIndex(index)} aria-label={item.label} aria-pressed={index === activeIndex} className="group flex items-center h-11 w-7 sm:w-12 cursor-pointer">
                  <span className="relative block h-[3px] w-full bg-white/25 group-hover:bg-white/60 overflow-hidden">
                    {activeIndex === index && <span key={item.id} onAnimationEnd={() => { if (!paused && !reduceMotion) next(); }} className="hero-chapter-progress absolute inset-0 origin-left bg-accent-signal" />}
                  </span>
                </button>
              ))}
            </div>
            {!reduceMotion && <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play sequence" : "Pause sequence"} className="grid size-11 place-items-center border border-white/30 hover:bg-white hover:text-black cursor-pointer">{paused ? <IconPlayerPlay size={17} /> : <IconPlayerPause size={17} />}</button>}
            <button type="button" aria-label="Next shot" onClick={next} className="grid size-11 place-items-center border border-white/30 hover:bg-accent-signal hover:text-black cursor-pointer"><IconArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
