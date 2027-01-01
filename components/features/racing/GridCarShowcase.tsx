"use client";
// Reuses the original team-page layered GT3 car parallax with the concept livery.
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { RevealTitleLine } from "@/components/shared/motion/Reveal";

const CONCEPT_CAR = {
  src: "/images/racing/gt3-concept.webp",
  width: 2048,
  height: 684,
  alt: "Illustrative Mercedes-AMG GT3 with pearl white, graphite and acid lime Voltwerk livery and Ujjwal Prakash sponsor lettering",
};

export function GridCarShowcase() {
  const sceneRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"],
  });

  // Preserve the original team page's motion values and counter-moving title.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const carX = useTransform(smoothProgress, [0, 1], ["-3vw", "3vw"]);
  const carScale = useTransform(smoothProgress, [0, 1], [1.0, 1.04]);
  const titleX = useTransform(smoothProgress, [0, 1], ["1vw", "-1vw"]);

  return (
    <figure ref={sceneRef} className="relative isolate -mx-[var(--nav-inset)] overflow-hidden pb-4">
      <div className="relative my-4 flex w-full flex-col items-center justify-center md:my-8">
        <motion.div
          aria-hidden="true"
          style={{ x: shouldReduceMotion ? 0 : titleX }}
          className="pointer-events-none relative z-0 w-full select-none text-center"
        >
          <div className="whitespace-nowrap font-sans text-[clamp(5rem,17vw,17rem)] font-medium leading-[0.85] tracking-[-0.05em] text-white">
            <RevealTitleLine delay={0.05}>GT3</RevealTitleLine>
          </div>
        </motion.div>
        <motion.div
          style={{
            x: shouldReduceMotion ? 0 : carX,
            scale: shouldReduceMotion ? 1 : carScale,
          }}
          className="relative z-10 -mt-[4vw] w-[85vw] max-w-[1360px] md:-mt-[5vw] lg:-mt-[6vw]"
        >
          <Image
            src={CONCEPT_CAR.src}
            width={CONCEPT_CAR.width}
            height={CONCEPT_CAR.height}
            alt={CONCEPT_CAR.alt}
            unoptimized
            sizes="(max-width: 1600px) 85vw, 1360px"
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </motion.div>
      </div>
      <figcaption className="px-[var(--nav-inset)] text-right font-mono text-[10px] tracking-wide text-white/45 sm:text-xs">
        Mercedes-AMG GT3 · Concept livery
      </figcaption>
    </figure>
  );
}
