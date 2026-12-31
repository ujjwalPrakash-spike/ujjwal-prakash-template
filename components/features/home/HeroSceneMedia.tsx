// Poster-first cinematic media; supplied video pauses without restarting the chapter.
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { HeroScene } from "@/lib/site/constants";

interface HeroSceneMediaProps {
  scene: HeroScene;
  paused: boolean;
  reduceMotion: boolean;
  eager: boolean;
}

export function HeroSceneMedia({ scene, paused, reduceMotion, eager }: HeroSceneMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playingFrame, setPlayingFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  const showVideo = Boolean(scene.video) && !reduceMotion && !failed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (paused) {
      video.pause();
      return;
    }
    // Autoplay can be blocked despite muted playback; the poster remains visible.
    void video.play().catch(() => undefined);
  }, [paused, showVideo]);

  return (
    <>
      <div className="hero-chapter-drift absolute inset-0">
        <Image src={scene.poster} alt="" fill loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} sizes="(min-width: 1024px) 68vw, 100vw" className="object-cover" style={{ objectPosition: scene.objectPosition }} />
      </div>
      {showVideo && (
        <video
          ref={videoRef}
          src={scene.video}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setPlayingFrame(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${playingFrame ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </>
  );
}
