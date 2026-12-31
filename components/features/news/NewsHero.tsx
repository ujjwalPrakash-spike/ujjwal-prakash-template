// Compact editorial masthead, leaving the featured story visible near the fold.
"use client";

import { RevealLine, RevealTitleLine } from "@/components/shared/motion/Reveal";
import { NEWS_CONFIG } from "@/lib/news/config";
import { TOKENS } from "@/lib/tokens";

interface NewsHeroProps {
  totalStories: number;
  totalCategories: number;
  latestDate: string;
}

export function NewsHero({ totalStories, totalCategories, latestDate }: NewsHeroProps) {
  return (
    <section
      aria-label="Journal introduction"
      style={{ paddingInline: TOKENS.paddingInline }}
      className="relative w-full bg-neutral-950 pt-24 pb-8 text-white sm:pt-32 sm:pb-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-6 flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-wider text-white/60">
          <p>{NEWS_CONFIG.eyebrow}</p>
          <p className="text-right">{latestDate}</p>
        </div>
        <div className="grid items-end gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <h1 className="font-sans text-[clamp(4.5rem,13vw,13rem)] font-medium leading-[0.82] tracking-[-0.065em]">
            <RevealTitleLine>{NEWS_CONFIG.title}</RevealTitleLine>
          </h1>
          <p className="max-w-[38ch] text-lg leading-relaxed text-white/70 sm:text-xl">
            {NEWS_CONFIG.intro}
          </p>
        </div>
        <div className="mt-9 sm:mt-14 mb-4"><RevealLine tone="dark" /></div>
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs tracking-wide text-white/55">
          <span><span className="text-white">{totalStories}</span> STORIES / {totalCategories} TOPICS</span>
          <span>EDITORIAL / MOTORSPORT</span>
        </div>
      </div>
    </section>
  );
}

export default NewsHero;
