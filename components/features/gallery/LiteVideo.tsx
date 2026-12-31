// Shows a local poster until playback is requested, then loads a native player.
"use client";

import { useState } from "react";
import Image from "next/image";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { TOKENS } from "@/lib/tokens";
import type { FilmItem } from "@/lib/gallery/types";

interface LiteVideoProps {
  film: FilmItem;
  className?: string;
  autoPlayOnClick?: boolean;
}

export function LiteVideo({
  film,
  className = "",
  autoPlayOnClick = true,
}: LiteVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      style={{ borderRadius: TOKENS.radiusPortrait }}
      className={`relative w-full aspect-video overflow-hidden bg-neutral-900 ${className}`.trim()}
    >
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
          <p>The film could not be loaded.</p>
          <button
            type="button"
            onClick={() => { setFailed(false); setIsPlaying(false); }}
            className="rounded-full border border-white/30 px-5 py-2 text-sm hover:bg-white/10 focus-visible:outline-2"
          >
            Try again
          </button>
        </div>
      ) : isPlaying ? (
        <video
          src={film.src}
          poster={film.poster}
          autoPlay={autoPlayOnClick}
          controls
          playsInline
          muted
          preload="metadata"
          aria-label={film.title}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-contain"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play film: ${film.title}`}
          className="group relative h-full w-full cursor-pointer overflow-hidden text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
        >
          <Image
            src={film.poster}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
          <span className="absolute inset-0 m-auto h-16 w-16 rounded-full bg-white text-neutral-950 flex items-center justify-center shadow-xl transition-transform motion-safe:group-hover:scale-110">
            <IconPlayerPlayFilled size={24} className="ml-0.5" />
          </span>
        </button>
      )}
    </div>
  );
}

export default LiteVideo;
