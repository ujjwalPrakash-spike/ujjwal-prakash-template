"use client";

// Alternating race role profile with scroll-linked photograph and editorial details.

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ImageSlot } from "@/components/shared/ui/ImageSlot";
import type { DriverData } from "@/lib/team/members";
import { TOKENS } from "@/lib/tokens";

interface DriverRoleProfileProps {
  driver: DriverData;
  index: number;
  demoMode: boolean;
}

export function DriverRoleProfile({ driver, index, demoMode }: DriverRoleProfileProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const mirrored = index % 2 === 1;
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div
      ref={rowRef}
      className="w-full flex flex-col lg:grid lg:grid-cols-12 lg:gap-12 lg:items-end"
    >
      <div
        className={`w-full max-w-[420px] lg:max-w-none mb-8 lg:mb-0 ${
          mirrored
            ? "lg:col-span-5 lg:col-start-8 lg:order-2"
            : "lg:col-span-5 lg:order-1"
        }`}
      >
        <motion.div
          initial={{
            clipPath: shouldReduceMotion ? "inset(0%)" : "inset(8%)",
            opacity: shouldReduceMotion ? 1 : 0,
          }}
          whileInView={{ clipPath: "inset(0%)", opacity: 1 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{
            duration: shouldReduceMotion ? 0.3 : 1.2,
            ease: TOKENS.ease,
          }}
          className="relative w-full overflow-hidden select-none group"
          style={{ borderRadius: TOKENS.radiusPortrait }}
        >
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : parallaxY }}
            className="relative w-full aspect-[4/5] overflow-hidden scale-[1.10] origin-center transition-all duration-600 ease-out grayscale [@media(hover:none)]:grayscale-0 group-hover:grayscale-0"
          >
            <ImageSlot
              src={driver.image}
              alt={driver.imageAlt ?? ""}
              aspectRatio="4:5"
              tone="light"
              border={false}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="w-full h-full !border-0 !shadow-none"
            />
          </motion.div>
        </motion.div>
        {demoMode && driver.image && <p className="mt-2 font-mono text-xs text-neutral-500">Reference photography · illustrative profile</p>}
      </div>

      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.75, ease: TOKENS.ease }}
        className={`w-full flex flex-col justify-end ${
          mirrored
            ? "lg:col-span-6 lg:col-start-1 lg:order-1"
            : "lg:col-span-6 lg:col-start-7 lg:order-2"
        }`}
      >
        <span
          className="font-mono font-medium text-neutral-950 tracking-[-0.06em] leading-[0.85] tabular-nums block select-none"
          style={{ fontSize: "clamp(5rem, 11vw, 11rem)" }}
          aria-label={`Car number ${driver.number}`}
        >
          #{driver.number}
        </span>
        <p className="font-sans text-[13px] uppercase tracking-[0.12em] text-neutral-950/55 mt-4 mb-2">
          {driver.department}
        </p>
        <h3
          className="font-sans font-medium text-neutral-950 tracking-[-0.04em] leading-[1.0]"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)" }}
        >
          {driver.name}
        </h3>
        <p className="font-sans text-[17px] text-neutral-950/65 mt-2">
          {driver.role}
        </p>
        <p className="font-sans text-[17px] text-neutral-950/75 max-w-[52ch] leading-relaxed mt-4 mb-6">
          {driver.description}
        </p>
        <dl className="w-full border-t border-neutral-950/10">
          {driver.highlights.map((highlight) => (
            <div
              key={highlight.label}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-2.5 border-b border-neutral-950/10 text-[16px]"
            >
              <dt className="font-sans font-medium text-neutral-950">{highlight.label}</dt>
              <dd className="font-sans text-neutral-950/60 sm:text-right">{highlight.detail}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}
