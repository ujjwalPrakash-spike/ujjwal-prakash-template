"use client";

// Introduces the fictional role directory and its four disciplines.

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TOKENS } from "@/lib/tokens";
import { CREATIVE_ATELIER, RACE_ENGINEERS } from "@/lib/team/members";

export function TeamHero({ driverCount, carCount, demoMode }: { driverCount: number; carCount: number; demoMode: boolean }) {
  const shouldReduceMotion = useReducedMotion();

  const stats = [
    { value: driverCount, label: "Race drivers" },
    { value: carCount, label: "Race cars" },
    { value: RACE_ENGINEERS.length, label: "Engineering roles" },
    { value: CREATIVE_ATELIER.length, label: "Creative roles" },
  ];

  return (
    <section className="relative w-full min-h-screen bg-neutral-950 text-white flex flex-col justify-between overflow-hidden pt-[var(--nav-h)]">

      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0, scale: shouldReduceMotion ? 1 : 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: TOKENS.ease }}
        className="pointer-events-none absolute top-[var(--nav-h)] right-0 w-full h-[46svh] lg:w-[66%] lg:h-[80%]"
      >
        <Image
          src="/media/curated/track/crew-service.webp"
          alt="Race crew servicing a car with its hood open"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/15 to-neutral-950/5" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-neutral-950 via-neutral-950/25 to-neutral-950/5" />
      </motion.div>

      <div className="relative flex-1 min-h-[24vh] lg:min-h-[10vh]" />

      <div
        className="relative z-10 mx-auto w-full max-w-[1440px] shrink-0"
        style={{
          paddingInline: TOKENS.paddingInline,
          paddingBottom: "clamp(48px, 8vh, 80px)",
        }}
      >
        <motion.p
          initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: TOKENS.ease }}
          className="text-[13px] uppercase tracking-[0.12em] text-white/50 mb-4"
        >
          ROSTER
        </motion.p>

        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : "100%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.9, delay: 0.1, ease: TOKENS.ease }}
            className="font-sans font-medium tracking-[-0.05em] leading-[0.88] text-white"
            style={{ fontSize: "clamp(3.25rem, 11.5vw, 11.5rem)" }}
          >
            Team & <br /> Roster
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: TOKENS.ease }}
          className="text-white/75 text-[17px] sm:text-[19px] leading-[1.6] max-w-[56ch] mb-12"
        >
          Meet the race entries, drivers and disciplines behind the programme. {demoMode && "Example roster and reference photography; not a real team line-up."}
        </motion.p>

        <div className="w-full">
          <div className="h-[1px] w-full bg-white/10 mb-6" />
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: TOKENS.ease }}
            className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col py-4 px-2 sm:px-6 first:pl-0 last:pr-0">
                <span
                  className="font-mono tabular-nums font-medium text-white tracking-tight"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
                >
                  {String(stat.value).padStart(2, "0")}
                </span>
                <span className="text-[13px] text-white/55 font-normal tracking-wide mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TeamHero;
