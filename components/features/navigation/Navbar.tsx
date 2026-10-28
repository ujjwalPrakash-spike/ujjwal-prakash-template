"use client";

import * as React from "react";
import { LogoBadge } from "@/components/ui/LogoBadge";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_INSET } from "@/lib/tokens";
import { useScrolled } from "@/hooks/useScrolled";
import { FullscreenMenu } from "./FullscreenMenu";
import {
  IconBrandLinkedin,
  IconBrandInstagram,
  IconBrandFacebook,
} from "@tabler/icons-react";

export interface NavbarProps {
  tone?: "light" | "dark";
  variant?: "default" | "bar";
  stickyScrolled?: boolean;
  transparent?: boolean;
}

const NAVBAR_SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: IconBrandLinkedin },
  { label: "Instagram", href: "https://instagram.com", icon: IconBrandInstagram },
  { label: "Facebook", href: "https://facebook.com", icon: IconBrandFacebook },
];

export function Navbar({
  tone = "dark",
  variant = "default",
  stickyScrolled = false,
  transparent = false,
}: NavbarProps) {
  void tone;
  void stickyScrolled;
  void transparent;

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const isBar = variant === "bar";
  const isScrolled = useScrolled(24, isBar);
  const shouldReduceMotion = useReducedMotion();

  // On the main hero (variant="default"): transparent background, relative positioning
  // On other pages (variant="bar"): solid black bg-neutral-950, fixed positioning
  const headerClass = isBar
    ? `fixed top-0 left-0 right-0 w-full z-[110] bg-neutral-950 border-b border-white/10 transition-all ${
        isScrolled ? "h-14" : "h-16"
      }`
    : "relative w-full z-50 bg-transparent border-b border-transparent py-2 sm:py-3";

  return (
    <>
      <header
        className={headerClass}
        style={{
          transitionDuration: shouldReduceMotion ? "0ms" : "250ms",
        }}
      >
        <div
          className="grid grid-cols-3 items-center w-full max-w-[1920px] mx-auto h-full"
          style={{ paddingInline: isBar ? NAV_INSET : undefined }}
        >
          {/* Left Column: Social Icons */}
          <div className="flex items-center gap-4 sm:gap-5 justify-start">
            {NAVBAR_SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white/80 hover:text-white transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded p-1 hover:scale-110"
                >
                  <Icon size={24} stroke={1.75} />
                </a>
              );
            })}
          </div>

          {/* Center Column: Logo Badge */}
          <div className="flex items-center justify-center">
            <LogoBadge
              size={isBar && isScrolled ? "bar-scrolled" : "bar"}
              onClick={() => {
                if (isMenuOpen) setIsMenuOpen(false);
              }}
            />
          </div>

          {/* Right Column: NAVIGATE + Hamburger Trigger */}
          <div className="flex items-center justify-end">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              className="group inline-flex items-center gap-3 min-h-[44px] px-2 py-2 text-white hover:opacity-85 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#93c5fd] focus-visible:outline-offset-2 transition-all cursor-pointer select-none"
            >
              <span className="hidden sm:inline-block text-[12px] font-mono uppercase tracking-[0.14em] text-white/80 group-hover:text-white transition-colors">
                {isMenuOpen ? "CLOSE" : "NAVIGATE"}
              </span>

              {/* Two-line morphing hamburger */}
              <div
                className="w-8 h-8 relative flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <motion.span
                  initial={false}
                  animate={
                    isMenuOpen
                      ? { rotate: 45, y: 0 }
                      : { rotate: 0, y: -3.5 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute w-[20px] h-[1.5px] bg-white rounded-full"
                />
                <motion.span
                  initial={false}
                  animate={
                    isMenuOpen
                      ? { rotate: -45, y: 0 }
                      : { rotate: 0, y: 3.5 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute w-[20px] h-[1.5px] bg-white rounded-full"
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <FullscreenMenu
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            triggerRef={menuButtonRef}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
