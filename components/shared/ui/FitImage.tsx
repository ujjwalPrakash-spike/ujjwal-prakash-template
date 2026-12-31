// FitImage: Stage container that holds product images with object-fit: contain and responsive padding,
// guaranteeing that tall (2:5), wide (5:2), and square (1:1) products are 100% visible without cropping.
"use client";

import React from "react";
import Image from "next/image";
import { TOKENS } from "@/lib/tokens";

export interface FitImageProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
  onClick?: () => void;
  sizes?: string;
  crossfadeKey?: string | number;
}

export function FitImage({
  src,
  alt,
  width = 800,
  height = 1000,
  tone = "dark",
  className = "",
  priority = false,
  onClick,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px",
  crossfadeKey,
}: FitImageProps) {
  const isDark = tone === "dark";

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      aria-label={onClick ? `Zoom ${alt}` : undefined}
      style={{
        borderRadius: TOKENS.radiusPortrait,
        padding: "clamp(16px, 3vw, 40px)",
      }}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden transition-colors ${
        isDark ? "bg-white/5" : "bg-neutral-100"
      } ${
        onClick
          ? "cursor-zoom-in outline-none focus-visible:ring-2 " +
            (isDark
              ? "focus-visible:ring-accent-signal focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              : "focus-visible:ring-neutral-950 focus-visible:ring-offset-2")
          : ""
      } ${className}`}
    >
      {src ? (
        <div key={crossfadeKey} className="relative w-full h-full animate-in fade-in duration-250">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-contain transition-transform duration-300 pointer-events-none select-none"
          />
        </div>
      ) : (
        /* Tonal geometric placeholder strictly constrained by ratio and available stage space */
        <div
          key={crossfadeKey}
          aria-hidden="true"
          style={{
            aspectRatio: `${width} / ${height}`,
            maxHeight: "100%",
            maxWidth: "100%",
          }}
          className={`w-full h-full rounded-md transition-opacity duration-250 ${
            isDark ? "bg-white/[0.08]" : "bg-neutral-950/[0.08]"
          }`}
        />
      )}
    </div>
  );
}

export default FitImage;
