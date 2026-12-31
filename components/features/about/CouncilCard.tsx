"use client";

// Editorial culture card with a photograph and expandable text.

import React, { useState } from "react";
import Image from "next/image";
import type { StudentCouncil } from "@/lib/about/campus-life";

export function CouncilCard({ council }: { council: StudentCouncil }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = council.description.length > 220;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] w-full bg-neutral-950/5 overflow-hidden">
        <Image
          src={council.logo}
          alt={council.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-full object-cover"
        />
      </div>

      <h4 className="text-[22px] font-medium text-neutral-950 tracking-tight">
        {council.title}
      </h4>

      <p
        className={`text-[15px] leading-[1.65] text-neutral-950/70 text-pretty ${
          !expanded && isLong ? "line-clamp-6" : ""
        }`}
      >
        {council.description}
      </p>

      {isLong ? (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-[13px] text-neutral-950 underline underline-offset-4 self-start font-medium"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}
