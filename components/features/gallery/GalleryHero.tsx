// Image-led editorial introduction with a compact archive index.
"use client";

import Image from "next/image";
import { RevealLine, RevealTitleLine } from "@/components/shared/motion/Reveal";
import { CountUp } from "@/components/shared/motion/CountUp";
import { GALLERY_CONFIG } from "@/lib/gallery/config";
import type { GalleryStats } from "@/lib/gallery/utils";
import { TOKENS } from "@/lib/tokens";

interface GalleryHeroProps {
  stats: GalleryStats;
}

export function GalleryHero({ stats }: GalleryHeroProps) {
  const statItems = [
    { label: "COLLECTIONS", value: stats.eventsCount },
    { label: "STILLS", value: stats.photosCount },
    ...(stats.filmsCount > 0 ? [{ label: "FILMS", value: stats.filmsCount }] : []),
  ];

  return (
    <section
      aria-label="Gallery introduction"
      style={{ paddingInline: TOKENS.paddingInline }}
      className="relative w-full bg-neutral-950 pt-24 pb-10 text-white sm:pt-32 sm:pb-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-end gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="mb-5 font-mono text-xs tracking-[0.12em] text-white/60">
              {GALLERY_CONFIG.eyebrow}
            </p>
            <h1 className="font-sans text-[clamp(4.4rem,12vw,12rem)] font-medium leading-[0.83] tracking-[-0.065em]">
              <RevealTitleLine>{GALLERY_CONFIG.title}</RevealTitleLine>
            </h1>
            <p className="mt-7 max-w-[36ch] text-[17px] leading-relaxed text-white/70 sm:text-lg">
              {GALLERY_CONFIG.subtitle}
            </p>
          </div>
          <figure className="relative">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900 lg:aspect-[16/10]">
              <Image
                src={GALLERY_CONFIG.heroImage}
                alt={GALLERY_CONFIG.heroImageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 font-mono text-[11px] text-white/50">
              <span>VISUAL STUDY / 2026</span>
              <span>MOTION &amp; FORM</span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-10 sm:mt-14 mb-6"><RevealLine tone="dark" /></div>
        <div className={stats.filmsCount > 0 ? "grid grid-cols-3 gap-4" : "grid grid-cols-2 gap-4"}>
          {statItems.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-mono text-2xl font-medium tabular-nums tracking-tight sm:text-3xl">
                <CountUp value={item.value} />
              </span>
              <span className="font-mono text-[10px] tracking-wider text-white/55 sm:text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GalleryHero;
