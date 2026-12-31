// Intro to the demonstration contact experience.
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CONTACT_CONFIG } from "@/config/contact";
import { TOKENS } from "@/lib/tokens";

export function ContactHero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative bg-neutral-950 text-white pt-36 pb-14 md:pt-48 md:pb-20">
      <div className="max-w-[1600px] mx-auto px-[var(--nav-inset)]">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-signal mb-5">{CONTACT_CONFIG.eyebrow}</p>
        <div className="overflow-hidden">
          <motion.h1 initial={{ y: reduceMotion ? 0 : "100%" }} animate={{ y: 0 }} transition={{ duration: reduceMotion ? 0 : TOKENS.durationText, ease: TOKENS.ease }} className="font-medium text-[clamp(4rem,15vw,15rem)] tracking-[-0.075em] leading-[0.87]">Contact.</motion.h1>
        </div>
        <p className="mt-7 text-white/65 max-w-[50ch] text-lg md:text-xl leading-relaxed">{CONTACT_CONFIG.intro}</p>
      </div>
    </section>
  );
}
