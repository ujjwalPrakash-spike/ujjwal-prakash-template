"use client";
// Scroll-driven presentation of the demonstration GT3 livery.
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const CONCEPT_CAR = {
  src: "/images/racing/gt3-concept.webp",
  width: 2048,
  height: 684,
  alt: "Illustrative Mercedes-AMG GT3 with pearl white, graphite and acid lime Voltwerk livery and Ujjwal Prakash sponsor lettering",
};

export function GridCarShowcase() {
  const sceneRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "center center"],
  });
  const x = useTransform(scrollYProgress, [0, 0.9, 1], ["9%", "0%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.55, 1, 1]);

  return (
    <figure
      ref={sceneRef}
      className="relative isolate -mx-3 overflow-hidden pb-4 pt-5 sm:mx-0 md:pt-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[8%] top-[5%] bottom-[8%] -z-10 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,255,255,0.09),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[13%] left-[12%] right-[12%] -z-10 h-[8%] rounded-[50%] bg-black/70 blur-xl"
      />
      <motion.div
        style={reduceMotion ? undefined : { x, opacity }}
        className="mx-auto w-full max-w-[1320px]"
      >
        <Image
          src={CONCEPT_CAR.src}
          width={CONCEPT_CAR.width}
          height={CONCEPT_CAR.height}
          alt={CONCEPT_CAR.alt}
          unoptimized
          sizes="(max-width: 768px) 95vw, (max-width: 1500px) 88vw, 1320px"
          className="block h-auto w-full select-none"
          draggable={false}
        />
      </motion.div>
      <figcaption className="mt-3 px-3 text-right font-mono text-[10px] tracking-wide text-white/45 sm:px-0 sm:text-xs">
        Mercedes-AMG GT3 · Concept livery
      </figcaption>
    </figure>
  );
}
