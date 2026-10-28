"use client";

import Link from "next/link";

interface LogoBadgeProps {
  className?: string;
  onClick?: () => void;
  brandName?: string;
  size?: "default" | "hero" | "footer" | "bar" | "bar-scrolled";
}

export function LogoBadge({
  className = "",
  onClick,
  brandName = "APEX",
  size = "default",
}: LogoBadgeProps) {
  const isCompact = size === "bar-scrolled" || size === "footer";

  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex flex-col items-center justify-center hover:opacity-85 transition-opacity group select-none ${className}`}
      aria-label={brandName}
    >
      {/* Geometric Apex Emblem */}
      <svg
        width={isCompact ? "20" : "24"}
        height={isCompact ? "14" : "17"}
        viewBox="0 0 26 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-white transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M13 0.5L25.5 17.5H18.2L13 9.2L7.8 17.5H0.5L13 0.5Z"
          fill="currentColor"
        />
        <polygon points="13,4.8 17.2,11.5 8.8,11.5" fill="#0a0a0a" />
      </svg>

      {/* Wordmark */}
      <span
        className={`font-sans font-medium tracking-[0.24em] uppercase text-white leading-none mt-1 ${
          isCompact ? "text-[9px]" : "text-[11px]"
        }`}
      >
        {brandName}
      </span>
    </Link>
  );
}

export default LogoBadge;
