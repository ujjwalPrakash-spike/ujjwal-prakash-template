// Signature 2-column offset editorial layout with scroll-linked parallax and image-led cards.
"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { IconArrowUpRight } from "@tabler/icons-react";
import { EmptyResults } from "@/components/directory/EmptyResults";
import { TOKENS } from "@/lib/tokens";
import { formatGalleryDate } from "@/lib/gallery/utils";
import type { GalleryEvent } from "@/lib/gallery/types";

interface GalleryEventsProps {
  events: GalleryEvent[];
  onClearFilters?: () => void;
}

function EventCard({ event, index }: { event: GalleryEvent; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();

  // Subtle scroll parallax: -4% to 4%
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  // A subtle ratio change keeps the image rhythm from becoming uniform.
  const isAltAspect = (index + 1) % 3 === 0;
  const aspectClass = isAltAspect ? "md:aspect-[21/15]" : "md:aspect-[4/3]";

  const formattedDate = formatGalleryDate(event.date);
  const photoCountLabel = `${event.photos.length} photos`;

  return (
    <Link
      ref={cardRef}
      href={`/gallery/${event.slug}`}
      aria-label={`${event.title}, ${formattedDate}, ${photoCountLabel}`}
      className="group flex flex-col w-full text-white outline-none focus-visible:outline-2 focus-visible:outline-accent-signal focus-visible:outline-offset-8 rounded-lg cursor-pointer"
    >
      {/* Cover Image Frame */}
      <div
        style={{ borderRadius: TOKENS.radiusPortrait }}
        className={`relative w-full aspect-[16/10] ${aspectClass} overflow-hidden bg-white/[0.05]`}
      >
        <motion.div
          style={{ y: reduceMotion ? 0 : parallaxY }}
          className="relative w-full h-[110%] -top-[5%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
        >
          {event.cover ? (
            <Image
              src={event.cover}
              alt={event.coverAlt}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-white/[0.08]" />
          )}
        </motion.div>

        {/* Hover View Label with Arrow (bottom-left, fades in on pointer hover only) */}
        <div className="hidden lg:flex absolute bottom-5 left-5 items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-950/80 backdrop-blur-md text-xs font-mono uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span>View</span>
          <IconArrowUpRight size={14} className="text-accent-signal" />
        </div>
      </div>

      {/* Meta Block Below Image */}
      <div className="mt-4 sm:mt-5 flex flex-col gap-2">
        <span className="font-mono text-[11px] text-white/50 tracking-wider uppercase">{event.series}</span>
        <h3
          className="font-sans font-medium tracking-[-0.03em] leading-[1.1] text-white transition-transform duration-300 group-hover:translate-x-2"
          style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)" }}
        >
          {event.title}
        </h3>

        <p className="max-w-[50ch] text-sm leading-relaxed text-white/65">{event.summary}</p>
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs font-mono text-white/55">
          <span>{event.location}</span>
          <span className="tabular-nums shrink-0">{photoCountLabel} <IconArrowUpRight size={15} className="inline-block align-text-bottom ml-1 text-white/75" /></span>
        </div>
      </div>
    </Link>
  );
}

export function GalleryEvents({ events, onClearFilters }: GalleryEventsProps) {
  if (events.length === 0) {
    return (
      <div className="py-24 max-w-xl mx-auto px-6">
        <EmptyResults
          message="No collections match your selected filters."
          onClear={onClearFilters}
        />
      </div>
    );
  }

  return (
    <section
      aria-label="Visual collections"
      style={{ paddingInline: TOKENS.paddingInline }}
      className="w-full max-w-[1440px] mx-auto py-12 sm:py-20 lg:pb-36"
    >
      <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
        <h2 className="text-2xl tracking-tight font-medium sm:text-4xl">Selected studies</h2>
        <span className="font-mono text-xs text-white/50">{events.length} COLLECTIONS</span>
      </div>
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:gap-x-20">
        {events.map((event, index) => (
          <div key={event.slug} className={index % 2 === 1 ? "lg:translate-y-16" : ""}>
            <EventCard event={event} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default GalleryEvents;
