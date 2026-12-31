// Displays a photograph with an actual crop focus, or an optional locally supplied film.
"use client";

import { useState } from "react";
import Image from "next/image";
import type { FrameStudy } from "@/lib/home/frame-studies";

interface FrameStudyMediaProps {
  study: FrameStudy;
  origin?: string;
  showFilm: boolean;
}

export function FrameStudyMedia({ study, origin, showFilm }: FrameStudyMediaProps) {
  const [failed, setFailed] = useState(false);
  const filmVisible = showFilm && study.video && !failed;

  return (
    <div className="relative h-full min-h-[270px] sm:min-h-[360px] lg:min-h-[510px] overflow-hidden bg-[#22241f]">
      {filmVisible ? (
        <video className="absolute inset-0 w-full h-full object-contain" src={study.video} poster={study.image} controls muted playsInline preload="metadata" onError={() => setFailed(true)} aria-label={`${study.title} footage`} />
      ) : (
        <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.16,1,.3,1)]" style={{ transformOrigin: origin ?? "center", transform: origin ? "scale(1.7)" : "scale(1)" }}>
          <Image src={study.image} alt={study.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
      )}
      {!filmVisible && <span className="absolute bottom-3 left-3 px-2.5 py-1.5 bg-black/75 text-white text-[10px] font-mono uppercase tracking-wider">{failed && showFilm ? "Film unavailable · " : ""}{study.credit}</span>}
    </div>
  );
}
